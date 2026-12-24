# irimi.io

The Irimi Labs homepage: static HTML, CSS and a little JavaScript in `site/`, with no build step.
The page for [irimi](https://github.com/irimi-io/Irimi), the agent replay tool, is at `/replay/`.

The homepage follows the browser's light or dark setting until a visitor uses the toggle
(`site/scripts/theme.js`). Its wings are drawn with WebGL (`site/scripts/wings.js`); where that is
not available, `wings-light.webp` or `wings-dark.webp` shows instead.

The essay sits below the landing screen, and the two fade into each other as the page scrolls
(`site/scripts/fade.js`). The privacy policy at `/privacy/` describes what the site collects: update it
when sign-ups, analytics or hosting change.

## Run it locally

```sh
python3 -m http.server 4173 --directory site
```

Then open http://127.0.0.1:4173.

## Test

```sh
npm test
```

Uses Node's built-in test runner (Node 22 or later). There are no dependencies to install.

## Deploy

Every push to `main` runs the tests, then publishes `site/` to GitHub Pages
(`.github/workflows/site.yml`). One-time setup in the repository's Settings → Pages: set the source
to **GitHub Actions** and the custom domain to `irimi.io`.

Browsers keep files from GitHub Pages for ten minutes. The deploy adds the commit to the address of every
style and script a page loads, so a returning visitor never sees a new page with old styles.

## Setup guide

`irimi.io/setup.md` is `SETUP.md` from the irimi repository, the guide a coding agent follows to
set irimi up. It is not kept here: every deploy fetches it from irimi's `main`, and an hourly run
redeploys when it has changed. To see it locally:

```sh
curl -o site/setup.md https://raw.githubusercontent.com/irimi-io/Irimi/main/SETUP.md
```

## Email signups

The form posts to a Google Apps Script web app that appends each signup to a Google Sheet. The
script is `sheet/Code.gs`.

1. Create a Google Sheet. The script writes to its first tab: column A is the time, column B the
   email, column C the `ref` code from the link the visitor came in on (empty if none). Email
   someone `irimi.io/launch?ref=<code>` to see which signups came from their link.
2. In the sheet, open **Extensions → Apps Script**, replace the contents of `Code.gs` with
   `sheet/Code.gs`, and save.
3. **Deploy → New deployment**, type **Web app**, execute as **Me**, access **Anyone**. Authorize
   when asked.
4. Copy the web app URL (it ends in `/exec`) into the `action` attribute of the form in
   `site/index.html`, `site/replay/index.html` and `site/launch/index.html`.

Homepage signups are recorded with the `ref` code `labs`, unless the visitor's link had its own.

To change the script later, use **Deploy → Manage deployments → Edit → New version**, which keeps the
same URL.
