# Intelligent Metro Train Scheduling — Product Showcase (GitHub Pages)

Zero-dependency, production-ready static product showcase website for **Intelligent Metro Train Scheduling**, unifying **Real-Time Dispatch → Live Timetable Rescheduling → Planned Timetable Synthesis → Manual Timetable Editing** on a single 3-Layer Hierarchical Neural Architecture and a `6.0×` High-Performance Event-Driven Simulation Engine.

## Local Preview

Because ES modules and `./data/live-telemetry.json` are loaded over HTTP, serve the directory with Python's built-in HTTP server:

```bash
cd /Volumes/UD210/wangyi/paper2/site
python3 -m http.server 8765
```

Then open `http://localhost:8765` in your browser.

## Publishing to GitHub Pages (Recommended: Standalone Public Repo)

Publishing `site/` as its own standalone public repository ensures **100% physical isolation** from internal research source code, model checkpoints, and commercial documents:

```bash
# Copy to a clean local directory outside exFAT (optional, avoids macOS ._* metadata)
rsync -av --exclude='._*' --exclude='.DS_Store' /Volumes/UD210/wangyi/paper2/site/ ~/intelligent-metro-scheduling-site/
cd ~/intelligent-metro-scheduling-site

git init -b main
git add .
git commit -m "Initial release: Intelligent Metro Train Scheduling product showcase"
git remote add origin https://github.com/<YOUR_ORG_OR_USER>/<REPO_NAME>.git
git push -u origin main
```

In GitHub repository **Settings → Pages**:
1. Under **Build and deployment → Source**, select **GitHub Actions** (uses the included `.github/workflows/deploy-pages.yml`), **or** select **Deploy from a branch** (`main` / `/ (root)`).
2. All asset URLs are relative (`./assets/...`, `./data/...`), so both root domains (`<org>.github.io`) and project subpaths (`<user>.github.io/<repo>/`) work out of the box.
