"""Optional local screenshot harness. Requires Python Playwright and Chromium.

Captures first views only (not interaction/accessibility certification).
Run with identical environment for both arms; output must not exist.
"""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import hashlib
import json
from pathlib import Path
import platform
import subprocess
import threading
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


def capture(run, output, executable=None):
    root = Path(__file__).resolve().parent
    subprocess.run(["node", str(root / "prepare-visual.mjs"), "verify", str(run)], check=True)
    config = json.loads((root / "visual.json").read_text())
    # Fail before creating the output for missing builds.
    for arm in ("baseline", "candidate"):
        for brief in config["briefs"]:
            case = run / arm / str(brief["id"])
            if not (case / "index.html").is_file():
                raise FileNotFoundError(case / "index.html")
            if any(p.is_symlink() for p in case.rglob("*")):
                raise RuntimeError(f"Symlink not allowed in isolated build: {case}")
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=executable)
        try:
            output.mkdir(parents=True, exist_ok=False)
            report = {"browser": browser.version, "platform": platform.platform(),
                      "fixtureLockSha256": hashlib.sha256((run / "fixture-lock.json").read_bytes()).hexdigest(),
                      "checks": [], "scope": "First view; manual interaction, contrast, locale and keyboard review still required"}
            for arm in ("baseline", "candidate"):
                shots = output / (arm + "-shots")
                shots.mkdir()
                for brief in config["briefs"]:
                    case_id = brief["id"]
                    case = run / arm / str(case_id)
                    fixture = json.loads((case / "input" / "fixture.json").read_text())
                    locale = fixture["locale"] if "-" in fixture["locale"] else "en-US"
                    server = ThreadingHTTPServer(("127.0.0.1", 0), partial(QuietHandler, directory=str(case)))
                    thread = threading.Thread(target=server.serve_forever, daemon=True)
                    thread.start()
                    base = f"http://127.0.0.1:{server.server_port}"
                    try:
                        for vp in config["viewports"]:
                            width, height = vp["width"], vp["height"]
                            context = browser.new_context(
                                viewport={"width": width, "height": height},
                                device_scale_factor=1, locale=locale,
                                timezone_id="Asia/Dhaka", color_scheme="light",
                                reduced_motion="no-preference", service_workers="block")
                            errors, blocked, failed = [], [], []
                            def route_handler(route):
                                parts = urlsplit(route.request.url)
                                if parts.scheme in ("data", "blob") or route.request.url.startswith(base + "/"):
                                    route.continue_()
                                else:
                                    blocked.append(route.request.url)
                                    route.abort()
                            context.route("**/*", route_handler)
                            page = context.new_page()
                            page.on("pageerror", lambda error: errors.append(str(error)))
                            page.on("requestfailed", lambda request: failed.append(request.url))
                            page.on("response", lambda response: failed.append(f"{response.status} {response.url}") if response.status >= 400 else None)
                            try:
                                page.goto(base + "/index.html", wait_until="load", timeout=15000)
                                page.evaluate("document.fonts.ready")
                                page.evaluate("Promise.all([...document.images].map(i=>i.decode().catch(()=>null)))")
                                page.wait_for_timeout(500)
                                layout = page.evaluate("""() => ({
                                  pageOverflow: document.documentElement.scrollWidth > innerWidth + 1,
                                  brokenImages: [...document.images].filter(i=>!i.complete || i.naturalWidth===0).map(i=>i.getAttribute('src')),
                                  language: document.documentElement.lang,
                                  loadedFonts: [...document.fonts].map(f=>({family:f.family,status:f.status}))
                                })""")
                                page.screenshot(path=str(shots / f"{case_id}-{width}.png"),
                                                animations="disabled", full_page=False)
                                report["checks"].append({"arm":arm,"id":case_id,"width":width,
                                    "height":height,"locale":locale,"layout":layout,"errors":errors,
                                    "blockedRequests":blocked,"failedRequests":failed})
                            finally:
                                context.close()
                    finally:
                        server.shutdown()
                        server.server_close()
                        thread.join()
            (output / "capture-report.json").write_text(json.dumps(report, indent=2) + "\n")
            bad = [row for row in report["checks"] if row["layout"]["pageOverflow"] or
                   row["layout"]["brokenImages"] or row["errors"] or row["blockedRequests"] or row["failedRequests"]]
            print(json.dumps({"captures":len(report["checks"]),"flagged":len(bad),
                              "report":str(output / "capture-report.json")}))
            # Flags require review; a nonzero status cannot be misread as a clean pass.
            return 1 if bad else 0
        finally:
            browser.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("run", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--chromium", help="Path to a specific Chromium executable")
    args = parser.parse_args()
    raise SystemExit(capture(args.run.resolve(), args.output.resolve(), args.chromium))
