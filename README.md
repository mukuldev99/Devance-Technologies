# Mukul Dev

My personal website: portfolio, apps and games, and blog.

Live at https://www.mukuldev.com.np

## How it works

Plain HTML, CSS and JavaScript. There is nothing to install. Every change to `master` goes live by itself: Cloudflare runs `npm run build`, which copies the site into `dist/`, and publishes it at www.mukuldev.com.np.

| File | What it holds |
|---|---|
| `index.html` | The whole site, including the portfolio text |
| `content.json` | Blog posts, apps and games |
| `img/` | App icons and screenshots |
| `worker/` | Anonymous visit counter and the private `/stats` page |
| `wrangler.jsonc`, `package.json`, `build.js` | Cloudflare setup. Keep these, or the domain stops updating |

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

Dayline's APK is a file in the [downloads repo](https://github.com/mukuldev99/downloads) itself, so replace `dayline.apk` there instead. Seven Plates works the same way, but its file name includes the version, so change its `link` too.

## Visitor counter

Each page view saves the time, page, approximate place, device type and the site the visitor came from. IP addresses are never stored, and there are no cookies. The results are at `/stats`, which only the owner can open after signing in through Cloudflare Access.

## Preview on your computer

Run `python -m http.server` in this folder and open http://localhost:8000.

The previous version of this site is on the `old-site` branch.
