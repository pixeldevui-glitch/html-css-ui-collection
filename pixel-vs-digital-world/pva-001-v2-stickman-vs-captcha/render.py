"""
Python orchestration wrapper for PVA-001-V2 (STICKMAN VS CAPTCHA).
Runs unit/rig verification, synthesizes procedural audio, and launches the 60fps Canvas export.
"""

import subprocess
from pathlib import Path

SRC_DIR = Path(__file__).resolve().parent


def main():
    print("Running rig & timeline math tests...")
    subprocess.run(["node", str(SRC_DIR / "test_pva_001.mjs")], check=True)
    print("Launching full 1080x1920 @ 60fps render pipeline...")
    subprocess.run(["node", str(SRC_DIR / "render_video.cjs")], check=True)


if __name__ == "__main__":
    main()
