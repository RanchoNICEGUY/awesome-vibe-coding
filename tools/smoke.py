"""Offline smoke checks with synthetic data. Run using Python 3.9+.

Run from a writable scratch directory. The script makes a fresh temporary
directory for each command and prints a JSON report on stdout. No installs,
account access, external services, user files or credentials are needed.
"""
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
from http.server import BaseHTTPRequestHandler, HTTPServer
from tempfile import TemporaryDirectory
from threading import Thread

DATA = '[{"name":"sage","active":true},{"name":"mint","active":false}]\n'


def check_rg(run, root):
    (root / "notes.txt").write_text("first\nsage\nsagebrush\n", encoding="utf-8")
    return run("--no-config", "--line-number", "--word-regexp", "sage", "notes.txt") == "2:sage"


def check_jq(run, root):
    return run("-r", ".[] | select(.active) | .name", data=DATA) == "sage"


def check_git(run, root):
    run("init", "--quiet", "--template=")
    (root / "plants.json").write_text(DATA, encoding="utf-8")
    run("add", "--", "plants.json")
    return run("diff", "--cached", "--name-status", "--") == "A\tplants.json"


def check_curl(run, root):
    class Resource(BaseHTTPRequestHandler):
        def do_GET(self):
            if self.path != "/plants.json":
                self.send_error(404)
                return
            payload = DATA.encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(payload)))
            self.end_headers()
            self.wfile.write(payload)

        def log_message(self, *args):
            pass

    with HTTPServer(("127.0.0.1", 0), Resource) as server:
        worker = Thread(target=server.serve_forever, daemon=True)
        worker.start()
        try:
            result = run("-q", "--silent", "--fail", "--noproxy", "*", "--proto",
                         "=http", "--max-time", "5",
                         f"http://127.0.0.1:{server.server_port}/plants.json")
            return result == DATA.strip()
        finally:
            server.shutdown()
            worker.join()


def check_deno(run, root):
    script = 'const sum = (a: number, b: number) => a + b;\nconsole.log(sum(13, 8));\n'
    (root / "sum.ts").write_text(script, encoding="utf-8")
    return run("run", "--no-config", "--no-prompt", "--cached-only",
               "--no-remote", "sum.ts") == "21"


def check_uv(run, root):
    run("--offline", "--no-config", "init", "--bare", "--vcs", "none",
        "--no-python-downloads", "--python", sys.executable, "herb-garden")
    manifest = root / "herb-garden" / "pyproject.toml"
    return 'name = "herb-garden"' in manifest.read_text(encoding="utf-8")


CHECKS = (
    ("rg", "BurntSushi/ripgrep", check_rg, "按完整单词搜索合成文本并核对行号"),
    ("jq", "jqlang/jq", check_jq, "从 JSON 数组筛选布尔字段并提取名称"),
    ("git", "git/git", check_git, "在新仓库暂存单个文件并核对新增状态，未提交"),
    ("curl", "curl/curl", check_curl, "向本机回环地址发起 HTTP GET 并核对响应正文"),
    ("deno", "denoland/deno", check_deno, "离线执行本地 TypeScript 加法程序并核对输出"),
    ("uv", "astral-sh/uv", check_uv, "使用现有 Python 离线生成项目并核对项目名"),
)


def probe(command, root):
    """Pass only command lookup and isolated runtime paths to subprocesses."""
    env = {
        "PATH": os.environ.get("PATH", os.defpath),
        "HOME": str(root),
        "TMPDIR": str(root),
        "XDG_CONFIG_HOME": str(root / "config"),
        "XDG_CACHE_HOME": str(root / "cache"),
        "XDG_DATA_HOME": str(root / "data"),
        "DENO_DIR": str(root / "deno"),
        "DENO_NO_UPDATE_CHECK": "1",
        "UV_OFFLINE": "1",
        "UV_PYTHON_DOWNLOADS": "never",
        "GIT_CONFIG_NOSYSTEM": "1",
        "GIT_CONFIG_GLOBAL": os.devnull,
        "GIT_ATTR_NOSYSTEM": "1",
        "GIT_TERMINAL_PROMPT": "0",
        "LC_ALL": "C",
    }

    def run(*args, data=""):
        output = subprocess.run(
            [command, *args], cwd=root, env=env, input=data,
            capture_output=True, encoding="utf-8", check=True, timeout=20,
        )
        return output.stdout.strip()

    return run


def main():
    results = []
    for name, slug, check, scope in CHECKS:
        command = shutil.which(name)
        if command is None:
            print(f"跳过 {name}，未找到命令", file=sys.stderr)
            continue
        version, passed = None, False
        with TemporaryDirectory(dir=Path.cwd()) as tmp:
            root = Path(tmp)
            run = probe(str(Path(command).absolute()), root)
            try:
                lines = run("--version").splitlines()
                match = re.search(r"\d+\.\d+(?:\.\d+)*", lines[0] if lines else "")
                if match:
                    version = match.group()
                    passed = check(run, root)
            except (OSError, subprocess.SubprocessError, UnicodeError) as error:
                print(f"{name} {type(error).__name__}", file=sys.stderr)
        results.append(dict(slug=slug, version=version, scope=scope, passed=passed))
    print(json.dumps(results, ensure_ascii=False, indent=2))
    return 0 if results and all(row["passed"] for row in results) else 1


if __name__ == "__main__":
    sys.exit(main())
