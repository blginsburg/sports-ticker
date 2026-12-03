# Sports Ticker

A full-screen, always-on scrolling sports ticker for a TV, tablet, or phone. Each row is one continuous ribbon of scores. The yellow rail on the left names the sport in view, and the next sport follows immediately after the last game of the previous one.

It covers the **NFL**, **NCAA football (Top 25)**, the **NBA**, **NCAA men’s basketball (Top 25)**, the **NHL**, **MLB**, and the **PGA Tour**.

**Live site:** [https://blginsburg.github.io/sports-ticker/](https://blginsburg.github.io/sports-ticker/)

Open that address in a current browser, then add it to the home screen for a standalone, landscape app. On a phone or tablet, use landscape.

## URL options

Add these after the address, for example `?speed=12&led=0`:

| Option | Meaning |
| --- | --- |
| `speed=16` | Scroll speed in percent of screen height per second. Default is 16. Lower is slower. `0` stops the scroll. |
| `led=0` | Turns off the LED dot-grid overlay (on by default). |
| `fs=9` | Forces the text size in `vh` units. By default the size depends on how many rows are showing. |
| `nofinals=ncaam,cfb` | Hides finished games for the listed leagues. League ids: `nfl`, `cfb`, `nba`, `ncaam`, `nhl`, `mlb`, `pga`. |
| `hide=mlb` | Hides whole leagues. |
| `safe=1` | Scrolls by moving `left` instead of a GPU transform. |
| `debug=1` | Shows a diagnostic overlay (user agent, row sizes, animation mode). |
| `base=URL` | (Testing.) Use another server instead of ESPN. |
| `date=20261201` | (Testing.) Pretend today is this Eastern Time date. |

## Data

Scores come from ESPN’s public, unofficial, undocumented scoreboard JSON at `site.api.espn.com`. It can change or vanish without notice.

This project is **not affiliated with, endorsed by, or sponsored by ESPN**.

## Install

This folder is a static site. Serve it as the root of a GitHub Pages project site (`https://<user>.github.io/sports-ticker/`), with every file in this folder at the **repository root**. GitHub Pages should be set to deploy from the default branch, `/` (root), not a `/docs` folder.
