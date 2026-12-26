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

1. A push to `main` calls the GitHub webhook of the Komodo stack `docs`.
2. Komodo pulls the repo and builds the image.
3. If the build passes, the container is replaced. If it fails (for example on a broken internal link), the old site stays up.

The `build` GitHub Action runs the same build and fails when the site doesn't build. It does not deploy.

To undo a change: `git revert` it and push.
