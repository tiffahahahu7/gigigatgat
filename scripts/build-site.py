#!/usr/bin/env python3
"""Build Hugo and remove obsolete pages without touching public/.git."""

import os
from pathlib import Path
import shutil
import subprocess
import tempfile


ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"


def page_outputs(directory):
    """Only prune page/feed output; leave Git files and old assets alone."""
    outputs = set()
    for folder, directories, files in os.walk(directory, followlinks=False):
        directories[:] = [
            name for name in directories
            if not name.startswith(".") and not (Path(folder) / name).is_symlink()
        ]
        for name in files:
            path = Path(folder) / name
            if not path.is_symlink() and (path.suffix in {".html", ".xml"} or name == "index.json"):
                outputs.add(path.relative_to(directory))
    return outputs


def main():
    with tempfile.TemporaryDirectory(prefix="gigigatgat-build-") as temporary:
        temporary = Path(temporary)
        destination = temporary / "site"
        environment = dict(os.environ, HUGO_RESOURCEDIR=str(temporary / "resources"))
        subprocess.run(
            ["hugo", "--noBuildLock", "--destination", str(destination)],
            cwd=ROOT, env=environment, check=True,
        )
        stale = sorted(page_outputs(PUBLIC) - page_outputs(destination))
        # Copy only after a successful build. Never replace the publish worktree.
        shutil.copytree(destination, PUBLIC, dirs_exist_ok=True)
        if stale:
            backup = Path(tempfile.mkdtemp(prefix="gigigatgat-stale-pages-"))
            for relative in stale:
                saved = backup / relative
                saved.parent.mkdir(parents=True, exist_ok=True)
                shutil.move(str(PUBLIC / relative), saved)
                print(f"Removed stale page: {relative}")
            print(f"Backed up {len(stale)} removed files to {backup}")
        else:
            print("No stale pages found.")
        print("Built public/. Nothing committed or published.")


if __name__ == "__main__":
    main()
