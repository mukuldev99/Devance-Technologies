# Mukul Dev

My personal website: portfolio, apps and games, and blog.

Live at https://mukuldev99.github.io/Devance-Technologies/

## How it works

Plain HTML, CSS and JavaScript. There is nothing to install or build. GitHub Pages serves the `master` branch as it is.

| File | What it holds |
|---|---|
| `index.html` | The whole site, including the portfolio text |
| `content.json` | Blog posts, apps and games |
| `img/` | App icons and screenshots |

## Add a blog post

Add an entry at the **top** of `"blog"` in `content.json`:

```json
{
  "id": "short-name",
  "title": "Title of the post",
  "date": "2027-01-05",
  "tag": "Weekly",
  "summary": "One line for the list.",
  "text": "First paragraph.\n\n## A heading\n\nSecond paragraph."
}
```

The `id` becomes the post's link, so don't change it later. `cover` and `spoilers` are optional.

## Update an app

Replace the APK in the [downloads release](https://github.com/mukuldev99/downloads/releases/tag/apps) using the same file name, then change `version` and `size` in `content.json`.

## Preview on your computer

Run `python -m http.server` in this folder and open http://localhost:8000.

The previous version of this site is on the `old-site` branch.
