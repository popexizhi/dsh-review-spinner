English | [中文](README.zh.md) | [Esperanto](README.eo.md)

# dsh-review-spinner

While a DSH session runs a **review** subagent, that session's row in the left
sidebar turns **deep plum** and gains a bar on its leading edge. You can keep
working in another conversation and still see, at a glance, that the other
session has reached its review step — and when the review ends, the row goes back
to its normal grey spinner by itself.

![A reviewing session row in the sidebar](docs/preview.png)

## What it looks for

A session row is highlighted while at least one of that session's **direct**
subagents is still running **and** that subagent is a review delegation:

- its durable subagent name contains `review` — `reviewer`, `docs-review`,
  `a11y-review`, `pr-42-review`, …; or
- its creation description contains `复核` — in Chinese setups a review run is often
  described that way (`独立复核 登录流程`, …).

Ordinary work subagents, the session's own turn, and every other loading spinner
in the app keep their normal theme color.

## Install

Requires a DSH profile with the Web app — DSH `>= 0.2.2-rc.4`.

**Discover (recommended)** — turn on the experimental **Custom plugin indexes**
bundle, open **Plugins → Discover → Add index source**, and enter:

```
https://raw.githubusercontent.com/popexizhi/dsh-review-spinner/main/market/index.json
```

**From Git** — **Plugins → Add plugin** and enter:

```
git+https://github.com/popexizhi/dsh-review-spinner.git
```

Pin an exact release when you want a reproducible install: replace `<commit>` with a
full 40-character commit from the repository history (the Discover listing already pins
one per version):

```
git+https://github.com/popexizhi/dsh-review-spinner.git#<commit>
```

**From a local directory** — copy this directory somewhere stable, then
**Plugins → Add plugin** → choose the directory.

The plugin is a bundle: it registers itself and loads on every start. Reload the
Web page once after installing. **Disable** or **remove** it in
**Plugins → Installed plugins** to stop or uninstall it.

## Color

Deep plum `#86198f` by default: 5.8:1 against a pastel-green sidebar surface,
where DSH's default spinner measures 2.6:1. Override it without editing this
plugin:

```css
:root { --dsh-review-spinner-color: #6d28d9; }
```

## How it works

- Node/React side: one Client entry registers an invisible marker into the
  sidebar's `sidebar.session.row.trailing` seat, but only for rows that currently
  have a running review subagent. Subagent facts come from the Session list's
  `subagentCatalog` projection and the shared Session status hook.
- Style side: the marker carries two scoped rules. One recolors the host's own
  `svg[data-state="ongoing"]` inside that row (color, 16px size, 3.2 stroke,
  brighter track); the other paints a 3px bar via `box-shadow` on the row.
  Everything is scoped with `:has([data-dsh-review-active])`, so no other row or
  spinner changes.

Nothing is patched in DSH itself — the plugin only uses the public Client slot
API plus documented theme tokens.

## Limitations

- Matching is by subagent name/description, so a review delegation that carries
  neither `review` nor `复核` is not highlighted.
- Only direct child subagents count; a grandchild review is not seen.
- The restyle targets the host's row markup (`data-row-key`,
  `svg[data-state="ongoing"]`). If a future DSH release changes those, the
  highlight simply stops appearing — the sidebar itself is unaffected.

## License

MIT
