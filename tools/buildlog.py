#!/usr/bin/env python3
"""Runs automatically on GitHub Actions (see .github/workflows/). You never need to run it.

Reads your public, non-fork GitHub repos and:
  * writes log.js         -> the `log` command on the portfolio
  * writes post.md        -> weekly LinkedIn / X drafts (the workflow opens it as an issue,
                             so GitHub emails it to you)
  * updates the activity block in a profile README if PROFILE_README is set
"""
import json, os, re, urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path

USER = os.environ.get("GH_USER", "Waheedsys")
TOKEN = os.environ.get("GITHUB_TOKEN", "")
ROOT = Path(__file__).resolve().parent.parent
DAYS = 14  # post drafts cover the last two weeks (workflow opens them every other Sunday)


def api(path):
    req = urllib.request.Request(f"https://api.github.com{path}", headers={"Accept": "application/vnd.github+json"})
    if TOKEN:
        req.add_header("Authorization", f"Bearer {TOKEN}")
    with urllib.request.urlopen(req) as r:
        return json.load(r)


def clean(msg):
    m = re.match(r"^\w+(\(.+?\))?!?:\s*(.+)", msg)
    return m.group(2) if m else msg


def main():
    skip = {f"{USER}.github.io".lower(), USER.lower()}
    repos = [r for r in api(f"/users/{USER}/repos?per_page=100&sort=pushed")
             if not r["fork"] and r["name"].lower() not in skip]
    log = []
    for r in repos:
        try:
            cs = api(f"/repos/{USER}/{r['name']}/commits?per_page=30")
        except Exception:
            continue  # empty repo
        for c in cs:
            log.append({
                "date": c["commit"]["author"]["date"][:10],
                "repo": r["name"],
                "msg": c["commit"]["message"].splitlines()[0],
                "url": c["html_url"],
            })
    log.sort(key=lambda e: e["date"], reverse=True)
    (ROOT / "log.js").write_text("window.LOG = " + json.dumps(log[:40], indent=1) + ";\n")
    print(f"log.js: {len(log[:40])} entries")

    # weekly post drafts
    since = (datetime.now(timezone.utc) - timedelta(days=DAYS)).date().isoformat()
    recent = [e for e in log if e["date"] >= since]
    post = ROOT / "post.md"
    if recent:
        by_repo = {}
        for e in recent:
            by_repo.setdefault(e["repo"], []).append(e)
        ranked = sorted(by_repo, key=lambda n: -len(by_repo[n]))[:3]   # top 3 repos by activity
        main_repo = ranked[0]
        url = f"https://github.com/{USER}/{main_repo}"
        lang_of = {r["name"]: (r["language"] or "code") for r in repos}
        lang = lang_of.get(main_repo, "code")
        sections = []
        for n in ranked:
            seen, items = set(), []
            for e in by_repo[n]:
                m = clean(e["msg"])
                if m.lower() not in seen:
                    seen.add(m.lower()); items.append("• " + m)
            sections.append(f"{n} ({lang_of.get(n, 'code')}, {len(by_repo[n])} commits) "
                            f"https://github.com/{USER}/{n}\n" + "\n".join(items[:6]))
        work = "\n\n".join(sections)
        tags = " ".join(sorted({"#" + lang_of.get(n, "code").lower().replace("+", "p").replace("#", "sharp") for n in ranked}))
        post.write_text(f"""Last two weeks of commits ({since} → today, {len(recent)} commits). Pick the bullets worth telling, fill in the lesson, paste. Close this issue when posted.

### LinkedIn
```
What I built in the last two weeks 🛠️

{work}

Biggest thing I learned: <ONE SENTENCE: a bug you hit and what it taught you>

Portfolio: https://{USER.lower()}.github.io

{tags} #buildinpublic #softwareengineering #opentowork
```

### X / Twitter
```
2 weeks of building {main_repo} ({lang}): {len(by_repo[main_repo])} commits.
• {clean(by_repo[main_repo][0]['msg'])}
Lesson: <one line>
{url}
#{lang.lower()} #buildinpublic
```
""")
        print(f"post.md: drafted ({len(recent)} commits, repos: {ranked})")
    elif post.exists():
        post.unlink()

    # profile README activity block
    readme = os.environ.get("PROFILE_README")
    if readme:
        p = Path(readme)
        rows = "\n".join(f"{e['date']}  {e['repo']:<12} {e['msg'][:60]}" for e in log[:6])
        block = f"<!--LOG:START-->\n```text\n{USER.lower()}@cachyos:~$ git log --recent\n{rows}\n```\n<!--LOG:END-->"
        p.write_text(re.sub(r"<!--LOG:START-->.*?<!--LOG:END-->", block, p.read_text(), flags=re.S))
        print("profile README updated")


if __name__ == "__main__":
    main()
