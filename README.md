# GitHub Pages Preview

This project can be deployed directly as a static site with GitHub Pages.

## Files

- `index.html`
- `styles.css`
- `script.js`
- `.nojekyll`

## Recommended Repo Setup

Publish from the `main` branch root directory.

## Local Update Flow

```bash
git add .
git commit -m "update preview"
git push origin main
```

After GitHub Pages is enabled, each push to `main` will update the site.

## One-Click Publish

Use either of these:

```bash
./publish.sh
```

Or on macOS, double-click:

```text
publish.command
```

Optional custom commit message:

```bash
./publish.sh "update step one spacing"
```
