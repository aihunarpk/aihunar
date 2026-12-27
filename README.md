# AI Hunar Juniors (juniors.aihunar.pk)

The complete static site is in `public/`. This branch is separate from the main AI Hunar site and never merges into `main`.

- Pictures: `public/img/`, each as `.avif` (1280x720) and `.webp` (older phones), every file under 120 KB.
- The Vercel project `aihunar-juniors` downloads one pinned commit of this branch and publishes `public/`.
  To update: push a commit here, then deploy again with the new commit hash in `build.mjs`.
