# waheedsys.github.io: terminal portfolio

White background, black monospace text, terminal-style. Recruiters see whoami/about/projects/contact
without typing; anyone curious can type `help`, `log`, `skills`, `sudo hire waheed`…

## Edit
Everything personal lives in **`data.js`**. Fill the `TODO`s (LinkedIn, email, location, resume).

## Publish (one time, ~5 min) → https://waheedsys.github.io
    gh auth login
    cd ~/projects/portfolio
    git init -b main && git add . && git commit -m "portfolio v1"
    gh repo create waheedsys.github.io --public --source=. --push
    # then on GitHub: repo → Settings → Pages → Branch: main / root → Save

## GitHub profile README (shows on github.com/Waheedsys)
    cd ~/projects/github-profile
    git init -b main && git add . && git commit -m "profile"
    gh repo create Waheedsys --public --source=. --push     # repo name must equal your username

## Fully automatic (GitHub Actions, nothing to run)
- Every day: the site's `log` and your profile's activity block refresh from your GitHub commits.
- Every Sunday: an issue "📣 Post this week" with LinkedIn + X drafts is opened; GitHub emails it to you.
  Fill in the one-line lesson, paste, close the issue.
- To change site text: edit `data.js` on github.com (pencil icon) → commit. Live in ~1 minute.
