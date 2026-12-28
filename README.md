# House of Gyi

Website for [House of Gyi](https://houseofgyi.com/) in Fort Worth, Texas.

## Local check

Use Node.js 22 or newer. Run `node check.mjs` from the repository root, then serve the static site with `python3 -m http.server 8000 --bind 127.0.0.1 --directory public` and open http://127.0.0.1:8000/.

## Publishing with Codex

Ask Codex to make edits on a new branch, run the checks, and share the Cloudflare Pages preview for review. Cloudflare builds the `houseofgyi` project from this repository. The build command is `node check.mjs`, the output directory is `public`, and `main` is the production branch. Approve the preview before merging into `main`.

Cloudflare manages the domain and certificates. The canonical address is https://houseofgyi.com/ and the www address redirects there. Repository changes do not require a Cloudflare API token or OpenAI API key.

## Site behavior

The case library uses fictional data. The consultation dialog prepares a draft in the browser. The separate contact form receives the selected topic in its URL. Visitors choose whether to enter and send their information there. Civic telemetry links to the original public data sources.

DM Sans is distributed with its [font license](public/assets/OFL-DM-Sans.txt).
