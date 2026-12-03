# Portfolio branch workflow

- Make website changes on `new-portfolio`, which holds the editable React source.
- Serve the proposed changes locally and share the preview URL for review. Wait for the user's explicit approval of the preview before deploying anything.
- Run `npm run build` in a `new-built-portfolio` worktree using the committed source from `new-portfolio`. Commit the generated files on `new-built-portfolio`.
- Publish the approved output from `new-built-portfolio` to `master`, the GitHub Pages deployment branch.
