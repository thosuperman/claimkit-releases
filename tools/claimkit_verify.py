#!/usr/bin/env python3
"""ClaimKit Verify: check a claim folder against the integrity manifest in its report.

ClaimKit claim packs include a table:

    ## 9. Integrity manifest
    | File | Size | SHA-256 |
    |---|---|---|
    | Invoice_ContosoBook14.pdf | 48213 | 3f1c... |

Run this on any computer (Python 3.9+, no dependencies) to confirm that every file listed
is present and unchanged:

    python3 claimkit_verify.py REPORT.md [FOLDER]

FOLDER defaults to the folder that contains REPORT.md. Exit code 0 = all files intact,
1 = at least one file changed or missing, 2 = manifest not found or unreadable.
Nothing is modified and nothing is sent anywhere.

Copyright 2026 HayAIX. Free to use; see LICENSE.md.
"""
from __future__ import annotations

import hashlib
import re
import sys
from pathlib import Path

ROW = re.compile(r"^\|\s*(?P<file>[^|]+?)\s*\|\s*(?P<size>[\d,]+)\s*\|\s*(?P<hash>[0-9a-fA-F]{64})\s*\|\s*$")


def parse_manifest(text: str) -> list[tuple[str, int, str]]:
    rows, inside = [], False
    for line in text.splitlines():
        if re.match(r"^#{1,6}\s.*(manifest|マニフェスト|toàn vẹn)", line, re.IGNORECASE):
            inside = True
            continue
        if inside and line.startswith("#"):
            break
        if inside:
            m = ROW.match(line.strip())
            if m:
                rows.append((m["file"].strip(), int(m["size"].replace(",", "")), m["hash"].lower()))
    return rows


def sha256(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for block in iter(lambda: f.read(1 << 20), b""):
            h.update(block)
    return h.hexdigest()


def verify(report: Path, folder: Path) -> tuple[int, list[str]]:
    try:
        rows = parse_manifest(report.read_text(encoding="utf-8"))
    except OSError as e:
        return 2, [f"cannot read report: {e}"]
    if not rows:
        return 2, ["no integrity manifest table found in the report"]
    folder = folder.resolve()
    lines, bad = [], 0
    for name, size, digest in rows:
        target = (folder / name).resolve()
        if folder not in target.parents and target != folder:
            lines.append(f"REJECTED  {name}  (path leaves the folder)")
            bad += 1
            continue
        if not target.is_file():
            lines.append(f"MISSING   {name}")
            bad += 1
            continue
        actual = sha256(target)
        if actual != digest:
            lines.append(f"CHANGED   {name}  (expected {digest[:12]}…, found {actual[:12]}…)")
            bad += 1
        elif target.stat().st_size != size:
            lines.append(f"CHANGED   {name}  (size {target.stat().st_size}, manifest {size})")
            bad += 1
        else:
            lines.append(f"INTACT    {name}")
    lines.append(f"{len(rows) - bad} of {len(rows)} files intact")
    return (0 if bad == 0 else 1), lines


def main(argv: list[str]) -> int:
    if len(argv) < 2 or argv[1] in ("-h", "--help"):
        print(__doc__)
        return 2
    report = Path(argv[1])
    folder = Path(argv[2]) if len(argv) > 2 else report.parent
    code, lines = verify(report, folder)
    print("\n".join(lines))
    return code


if __name__ == "__main__":
    sys.exit(main(sys.argv))
