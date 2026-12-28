# House of Gyi website

This repository supplies the public website for https://houseofgyi.com/ through Cloudflare Pages. Keep deployable website files in `public/`. The site uses plain HTML, CSS and browser JavaScript. No package installation is needed.

## Work on the site

- Start each change on a branch from `main`. Run `node check.mjs` before pushing.
- Open the page in a browser. Check the navigation, sample case, consultation flow and mobile layout when affected. Never submit a real inquiry as a test.
- Review the Cloudflare Pages preview for the exact commit. The project is `houseofgyi` and the output directory is `public`.
- Pushing to `main` can publish immediately. Merge or deploy only when the owner requests release. Check both the canonical address and `www` after release.

## Publication boundaries

Only commit material suitable for a public repository. Keep secrets, private records and user data out of the repository. Preserve the fictional labels on case studies and keep consultation drafts local to the browser. Changes to DNS, email routing or access policies are separate from routine website edits.
