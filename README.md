# docs

Source of https://docs.latte.cx, the user guide for the latte.cx apps (Docusaurus).

**This repo is public.** Never commit passwords, tokens, personal details or how the servers are set up.

## Edit

Pages are in `docs/`. Write in plain language for people who aren't technical. The sidebar order comes from each page's `sidebar_position`.
Push to `main` and the site updates in a minute or two. Check a change first with:

```bash
npm ci && npm run build
```

`npm start` gives a live preview.

## Deploy

A push to `main` runs the `build` GitHub Action. It builds the site into an image, checks that it answers, and publishes it as `ghcr.io/masonbesmer/docs:1.0.<number>`. The new version is then rolled out from a separate repo.

If the build fails (for example on a broken internal link), nothing is published and the old site stays up.

The site is also still built and deployed the old way, by a Komodo webhook on every push, until the move is finished.

To undo a change: `git revert` it and push.
