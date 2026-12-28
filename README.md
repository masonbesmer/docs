# docs

Source of https://docs.latte.cx, the user guide for the latte.cx apps (Docusaurus).

**This repo is public.** Never commit passwords, tokens, personal details or how the servers are set up.

## Edit

Pages are in `docs/`. Write in plain language for people who aren't technical. The sidebar order comes from each page's `sidebar_position`.
Push to `main` and the site updates by itself, usually within a few hours. Check a change first with:

```bash
npm ci && npm run build
```

`npm start` gives a live preview.

## Deploy

A push to `main` runs the `build` GitHub Action. It builds the site into an image, checks that it answers, and publishes it as `ghcr.io/masonbesmer/docs:1.0.<number>`. The new version is then picked up and rolled out from a separate repo, which checks for new versions every few hours.

If the build fails (for example on a broken internal link), nothing is published and the old site stays up.

To undo a change: `git revert` it and push.
