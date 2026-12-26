#!/usr/bin/env python3
"""
대결 닌자냥 - GitHub Pages 무재설치 원격 자동 업데이트 배포 도구
- git 설치 없이 Python + GitHub CLI(gh) 토큰만으로 변경된 파일만 빠르게 배포합니다.
- 배포 시 preview/version.json 버전을 자동 갱신하여 안드로이드 APK·아이폰 PWA 앱에 자동 반영됩니다.
"""

from __future__ import annotations

import argparse
import base64
import datetime
import hashlib
import json
import os
import subprocess
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

OWNER = "shinwonhwa93-ai"
REPO = "daegyeol-ninjawang"
BRANCH = "main"
PAGES_URL = f"https://{OWNER}.github.io/{REPO}/preview/"
APK_DOWNLOAD_URL = f"https://github.com/{OWNER}/{REPO}/releases/download/latest-apk/daegyeol-ninjawang-android.apk"

ROOT_DIR = Path(__file__).resolve().parent.parent

INCLUDE_ROOT_FILES = [
    ".nojekyll",
    "index.html",
    "README.md",
    "characters_25.json",
    "설계서.md",
]

INCLUDE_DIRS = [
    "preview",
    "assets/audio",
    "assets/icons",
    "assets/images/board",
    "assets/images/cats",
    "assets/images/cats_anim",
    "mobile_shell_android",
    ".github",
    "tools",
]

EXCLUDE_NAMES = {".DS_Store", "Thumbs.db", "__pycache__", ".gradle", "build", ".idea"}


def get_gh_token() -> str:
    try:
        out = subprocess.check_output(["gh", "auth", "token"], text=True, stderr=subprocess.PIPE).strip()
        if out:
            return out
    except Exception as exc:
        print(f"[오류] GitHub CLI(gh) 토큰을 읽지 못했습니다: {exc}")
        print("먼저 터미널에서 'gh auth login'으로 로그인해 주세요.")
        sys.exit(1)
    print("[오류] GitHub 로그인 토큰이 비어 있습니다.")
    sys.exit(1)


def api_request(token: str, method: str, endpoint: str, body: dict | None = None) -> dict:
    url = f"https://api.github.com{endpoint}"
    headers = {
        "Authorization": f"Bearer {token}",
        "Accept": "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "daegyeol-ninjawang-deployer",
    }
    data = None
    if body is not None:
        data = json.dumps(body).encode("utf-8")
        headers["Content-Type"] = "application/json"

    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=45) as resp:
            raw = resp.read().decode("utf-8")
            return json.loads(raw) if raw else {}
    except urllib.error.HTTPError as err:
        err_body = err.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"GitHub API 오류 ({err.code} {method} {endpoint}): {err_body}") from err


def git_blob_sha(data: bytes) -> str:
    header = f"blob {len(data)}\0".encode("utf-8")
    return hashlib.sha1(header + data).hexdigest()


def collect_local_files(include_workflows: bool = True) -> dict[str, Path]:
    files: dict[str, Path] = {}
    for name in INCLUDE_ROOT_FILES:
        p = ROOT_DIR / name
        if p.is_file():
            files[name] = p

    for rel_dir in INCLUDE_DIRS:
        if not include_workflows and rel_dir == ".github":
            continue
        base = ROOT_DIR / rel_dir
        if not base.exists():
            continue
        for dirpath, dirnames, filenames in os.walk(base):
            dirnames[:] = [d for d in dirnames if d not in EXCLUDE_NAMES]
            for fn in filenames:
                if fn in EXCLUDE_NAMES or fn.endswith(".pyc"):
                    continue
                full = Path(dirpath) / fn
                rel = full.relative_to(ROOT_DIR).as_posix()
                if not include_workflows and rel.startswith(".github/workflows/"):
                    continue
                files[rel] = full
    return files


def bump_version_json(note: str) -> str:
    now = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9)))
    ver = now.strftime("%Y%m%d-%H%M%S")
    payload = {
        "version": ver,
        "updatedAt": now.isoformat(timespec="seconds"),
        "note": note,
    }
    ver_path = ROOT_DIR / "preview" / "version.json"
    ver_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return ver


def ensure_repo_and_branch(token: str) -> tuple[str | None, str | None, dict[str, str]]:
    """저장소가 없으면 생성하고, main 브랜치의 HEAD 커밋·트리·파일 SHA 맵을 반환합니다."""
    try:
        api_request(token, "GET", f"/repos/{OWNER}/{REPO}")
    except RuntimeError as e:
        if "404" in str(e):
            print(f"[안내] GitHub 공개 저장소 '{OWNER}/{REPO}' 생성 중...")
            api_request(
                token,
                "POST",
                "/user/repos",
                {
                    "name": REPO,
                    "description": "대결 닌자냥 - 25종 고양이 닌자 5x5 스텔스 대전 모바일 앱 & 자동 업데이트",
                    "private": False,
                    "auto_init": True,
                },
            )
            time.sleep(2)
        else:
            raise

    try:
        ref = api_request(token, "GET", f"/repos/{OWNER}/{REPO}/git/ref/heads/{BRANCH}")
        head_commit_sha = ref["object"]["sha"]
        commit = api_request(token, "GET", f"/repos/{OWNER}/{REPO}/git/commits/{head_commit_sha}")
        base_tree_sha = commit["tree"]["sha"]
        tree_resp = api_request(token, "GET", f"/repos/{OWNER}/{REPO}/git/trees/{base_tree_sha}?recursive=1")
        remote_blobs = {
            item["path"]: item["sha"]
            for item in tree_resp.get("tree", [])
            if item.get("type") == "blob"
        }
        return head_commit_sha, base_tree_sha, remote_blobs
    except RuntimeError:
        # 빈 저장소인 경우 README 초기화 커밋 생성
        api_request(
            token,
            "PUT",
            f"/repos/{OWNER}/{REPO}/contents/README.md",
            {
                "message": "초기 저장소 생성",
                "content": base64.b64encode(b"# daegyeol-ninjawang\n").decode("ascii"),
            },
        )
        time.sleep(1.5)
        return ensure_repo_and_branch(token)


def ensure_github_pages(token: str) -> None:
    try:
        api_request(token, "GET", f"/repos/{OWNER}/{REPO}/pages")
    except RuntimeError as e:
        if "404" in str(e):
            print("[안내] GitHub Pages 활성화 중...")
            try:
                api_request(
                    token,
                    "POST",
                    f"/repos/{OWNER}/{REPO}/pages",
                    {"source": {"branch": BRANCH, "path": "/"}},
                )
            except RuntimeError as pe:
                print(f"[참고] Pages 활성화 응답: {pe}")


def deploy_once(note: str = "게임 업데이트 반영", include_workflows: bool = True, force: bool = False) -> bool:
    token = get_gh_token()
    head_commit_sha, base_tree_sha, remote_blobs = ensure_repo_and_branch(token)

    local_files = collect_local_files(include_workflows=include_workflows)
    changed_non_version = []
    for rel, path in local_files.items():
        if rel == "preview/version.json":
            continue
        data = path.read_bytes()
        if remote_blobs.get(rel) != git_blob_sha(data):
            changed_non_version.append(rel)

    if not changed_non_version and not force:
        print("[완료] 변경된 파일이 없어 배포를 건너뜁니다.")
        ensure_github_pages(token)
        return False

    ver = bump_version_json(note)
    local_files = collect_local_files(include_workflows=include_workflows)

    tree_entries = []
    uploaded_count = 0
    for rel, path in sorted(local_files.items()):
        data = path.read_bytes()
        local_sha = git_blob_sha(data)
        if remote_blobs.get(rel) == local_sha:
            continue
        blob_resp = api_request(
            token,
            "POST",
            f"/repos/{OWNER}/{REPO}/git/blobs",
            {
                "content": base64.b64encode(data).decode("ascii"),
                "encoding": "base64",
            },
        )
        tree_entries.append(
            {
                "path": rel,
                "mode": "100644",
                "type": "blob",
                "sha": blob_resp["sha"],
            }
        )
        uploaded_count += 1
        print(f"  ↑ 업로드: {rel}")

    if not tree_entries:
        print("[완료] 업로드할 변경사항이 없습니다.")
        return False

    new_tree = api_request(
        token,
        "POST",
        f"/repos/{OWNER}/{REPO}/git/trees",
        {"base_tree": base_tree_sha, "tree": tree_entries},
    )
    new_commit = api_request(
        token,
        "POST",
        f"/repos/{OWNER}/{REPO}/git/commits",
        {
            "message": f"업데이트 반영 ({ver}): {note}",
            "tree": new_tree["sha"],
            "parents": [head_commit_sha],
        },
    )
    api_request(
        token,
        "PATCH",
        f"/repos/{OWNER}/{REPO}/git/refs/heads/{BRANCH}",
        {"sha": new_commit["sha"], "force": False},
    )
    ensure_github_pages(token)

    print(f"\n✅ 배포 완료! ({uploaded_count}개 파일 반영, 버전: {ver})")
    print(f"🌐 아이폰/웹 앱 주소: {PAGES_URL}")
    print(f"📱 안드로이드 APK 링크: {APK_DOWNLOAD_URL}")
    print("💡 약 30초~1분 뒤 휴대폰 앱을 열거나 '🔄 최신' 버튼을 누르면 재설치 없이 자동 반영됩니다.")
    return True


def watch_loop(include_workflows: bool = True) -> None:
    print("============================================================")
    print("🐾 대결 닌자냥 실시간 자동 배포 모드 시작 (Ctrl+C로 종료)")
    print("   파일을 수정·저장하면 자동으로 휴대폰 앱에 반영됩니다!")
    print("============================================================")

    def snapshot() -> dict[str, float]:
        snap = {}
        for rel, path in collect_local_files(include_workflows=include_workflows).items():
            if rel == "preview/version.json":
                continue
            try:
                snap[rel] = path.stat().st_mtime
            except OSError:
                pass
        return snap

    prev = snapshot()
    while True:
        time.sleep(2.5)
        curr = snapshot()
        if curr != prev:
            print("\n[감지] 파일 변경 확인! 잠시 대기 후 자동 배포합니다...")
            time.sleep(2.0)
            curr = snapshot()
            try:
                deploy_once(note="실시간 자동 저장 반영", include_workflows=include_workflows)
            except Exception as exc:
                print(f"[오류] 자동 배포 실패: {exc}")
            prev = snapshot()


def main() -> None:
    parser = argparse.ArgumentParser(description="대결 닌자냥 원격 자동 업데이트 배포 스크립트")
    parser.add_argument("-m", "--message", default="게임 업데이트 반영", help="배포 메모")
    parser.add_argument("--watch", action="store_true", help="파일 변경 감시 및 자동 배포 모드")
    parser.add_argument("--include-workflows", action="store_true", help=".github/workflows 포함 (workflow 권한 필요)")
    parser.add_argument("--force", action="store_true", help="변경 없어도 버전 갱신 후 강제 배포")
    args = parser.parse_args()

    include_wf = args.include_workflows
    if args.watch:
        watch_loop(include_workflows=include_wf)
    else:
        deploy_once(note=args.message, include_workflows=include_wf, force=args.force)


if __name__ == "__main__":
    main()
