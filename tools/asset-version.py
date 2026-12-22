#!/usr/bin/env python3
"""Stamp a cache-busting version on every CSS and JS file the course loads.

Cloudflare keeps CSS and JS for 4 hours, so a changed file needs a new URL.
Each file gets ?v=<hash of its content>, written into index.html only:
  - on every local <link> and <script>,
  - in an import map, which covers the imports between ES modules.

  tools/asset-version.py            stamp index.html from the working files
  tools/asset-version.py --check    exit 1 if index.html is out of date
  tools/asset-version.py --install  add the pre-commit hook (once per clone)
  tools/asset-version.py --hook     used by the hook: stamps the staged version
"""
import json
import os
import re
import subprocess
import sys
from pathlib import Path

HTML = "index.html"
MAP = re.compile(r'  <script type="importmap">.*?</script>\n', re.S)
TAG = re.compile(r'((?:href|src)=")((?:css|js)/[^"?]+)(?:\?v=[0-9a-f]+)?"')
ENTRY = '  <script type="module" src="js/main.js'


def git(*args, data=None):
    return subprocess.run(["git", *args], input=data, check=True, stdout=subprocess.PIPE).stdout


def staged_versions():
    out = git("ls-files", "-s", "-z", "--", "css", "js").decode()
    rows = (row.split("\t", 1) for row in out.split("\0") if row)
    return {path: meta.split()[1][:8] for meta, path in rows}


def working_versions():
    out = git("ls-files", "-z", "--cached", "--others", "--exclude-standard", "--", "css", "js").decode()
    paths = sorted({p for p in out.split("\0") if p and Path(p).is_file()})
    hashes = git("hash-object", "--", *paths).decode().split()
    return {path: h[:8] for path, h in zip(paths, hashes)}


def stamp(html, versions):
    def tag(match):
        path = match[2]
        if path not in versions:
            sys.exit(f"asset-version: {HTML} links to a missing file: {path}")
        return f'{match[1]}{path}?v={versions[path]}"'

    html = TAG.sub(tag, MAP.sub("", html))
    if html.count(ENTRY) != 1:
        sys.exit(f"asset-version: expected one js/main.js module script in {HTML}")
    imports = {f"./{p}": f"./{p}?v={v}" for p, v in sorted(versions.items()) if p.endswith(".js")}
    block = json.dumps({"imports": imports}, indent=2)
    return html.replace(ENTRY, f'  <script type="importmap">\n{block}\n  </script>\n{ENTRY}')


def install():
    hook = Path(git("rev-parse", "--git-path", "hooks/pre-commit").decode().strip())
    body = "#!/bin/sh\nexec python3 tools/asset-version.py --hook\n"
    if hook.exists() and hook.read_text() != body:
        sys.exit(f"asset-version: {hook} already exists, add the call by hand")
    hook.parent.mkdir(parents=True, exist_ok=True)
    hook.write_text(body)
    hook.chmod(0o755)
    print("pre-commit hook installed")


def main():
    os.chdir(git("rev-parse", "--show-toplevel").decode().strip())
    mode = sys.argv[1] if len(sys.argv) > 1 else ""
    if mode == "--install":
        return install()
    if mode not in ("", "--check", "--hook"):
        sys.exit(__doc__)

    page = Path(HTML)
    if mode == "--hook":
        # Stamp the staged page itself, so unstaged edits never slip into the commit.
        versions = staged_versions()
        blob = git("hash-object", "-w", "--stdin", data=stamp(git("show", f":{HTML}").decode(), versions).encode())
        git("update-index", "--cacheinfo", f"100644,{blob.decode().strip()},{HTML}")
    else:
        versions = working_versions()

    old = page.read_text()
    new = stamp(old, versions)
    if mode == "--check":
        sys.exit(0 if new == old else f"asset-version: {HTML} is out of date")
    if new != old:
        page.write_text(new)


if __name__ == "__main__":
    main()
