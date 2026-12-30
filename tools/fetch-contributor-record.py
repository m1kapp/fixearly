#!/usr/bin/env python3
"""Snapshot the public contributor record that the landing's top section quotes.

The landing links to the same GitHub search, so the numbers must match what a
visitor sees there. They are a different scope from impact.json, which only
tracks PRs tied to a rule.
"""

import datetime as dt
import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = f"{ROOT}/data/contributor-record.json"
AUTHOR = "irontaek"
QUERY = f"is:pr author:{AUTHOR} is:public -user:{AUTHOR} -org:m1kapp"


def gh(*args):
    result = subprocess.run(["gh", "api", "-X", "GET", "search/issues", *args],
                            capture_output=True, text=True, timeout=60)
    if result.returncode:
        sys.exit(result.stderr.strip())
    return result.stdout


total = int(gh("-f", f"q={QUERY}", "-f", "per_page=1", "-q", ".total_count"))
merged = gh("--paginate", "-f", f"q={QUERY} is:merged", "-f", "per_page=100",
            "-q", ".items[].repository_url").split()
repos = sorted({url.split("/repos/")[1] for url in merged})
assert 0 < len(repos) <= len(merged) <= total, (len(repos), len(merged), total)

data = {
    "generatedAt": dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds"),
    "query": QUERY,
    "total": total,
    "merged": len(merged),
    "mergedRepos": repos,
}
with open(OUT, "w", encoding="utf-8") as file:
    json.dump(data, file, ensure_ascii=False, indent=2)
    file.write("\n")
print(f"contributor-record.json → 공개 PR {total}건 · 머지 {len(merged)}건 · 저장소 {len(repos)}곳")
