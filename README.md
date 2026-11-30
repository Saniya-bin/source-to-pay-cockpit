# Source-to-Pay Cockpit

AI agents for procurement on one shared spend base: a working prototype on fictional PMI-style data, with its user guide, deployment proposal, report and demo film.

## What's in this repository

| Folder | What it is |
| --- | --- |
| `cockpit/` | The cockpit itself: one self-contained HTML file (Angular 22 build), identical to the live claude.ai version |
| `deploy/aws/` | AWS demo kit: Amplify deploy script, IAM policies, a Bedrock adapter (Lambda) and the Teams app |
| `deploy/onprem-kit/` | Kit for PMI's own servers: demo site with local fonts, NGINX and IIS settings, a container, and the Teams app builder (see its README) |
| `decks/user-guide/` | User guide deck, 21 slides: slide HTML with speaker notes, and the screenshots |
| `decks/proposal/` | Deployment proposal deck, 23 slides |
| `PMI ONLY/` | Everything finished that names PMI: the report *Source-to-Pay Cockpit: AI in PMI Procurement* (PDF and Word), the user guide and deployment proposal PDFs, the demo film MP4 with voice and music (about 100 MB), and the film's transcript and subtitles |
| `video/` | The demo film's scene source |
| `generic/` | The same report, user guide and demo film without any company name, with IMD as the byline |
| `earlier-prototypes/` | Two early explorations: an Angular source-to-pay navigator and a React prototype |

## Run the cockpit

Open `cockpit/index.html` in a browser. Outside claude.ai it runs in browser-only mode: work stays in that browser, and the agents use their rule-based fallbacks instead of AI. Sign in with a demo username, `admin` or `owner`, and ask the cockpit owner for the password. The sign-in is a demo, not security.

To serve it from a web server, use `deploy/onprem-kit/` (the page makes no requests outside the network) or `deploy/aws/` (see its README).

## Live versions

These claude.ai links open only for people the owner has shared them with.

| Material | Link |
| --- | --- |
| Cockpit, with shared workspace and AI agents | https://claude.ai/artifact/Pmgapa3f1xGvUdY9jnQmLw |
| User guide | https://claude.ai/artifact/2DSGpeBTr6n1y8sLpKpc3k |
| Deployment proposal | https://claude.ai/artifact/3DD2PRgmJMTL9q5N7TLsUq |
| Report, editable | https://claude.ai/artifact/3cYMLcCBbgPd7idzLVNpzz |
| Demo film, animation version | https://claude.ai/artifact/QzcdyiTfV6C2hvUS86wc3w |
| Film transcript | https://claude.ai/artifact/7WVtVjdwpFotDHuhfcJNM9 |

## Not in this repository

- The narration audio and earlier cuts of the film.
- Build output and `node_modules`. Run `npm install` in a prototype folder to restore them.

## Notes

- All data is fictional and PMI-style. Nothing is connected to PMI's systems.
- The report includes the author's contact details, and the cockpit holds the demo sign-in as SHA-256 hashes. Keep this repository private, or change the demo passwords before making it public.
- Slide HTML refers to images as `/_blob/<id>`; the same image is `assets/<id>.png` in that deck's folder.
- The film's scene modules run inside the Claude Motion artifact type, which is not included.
- Third-party files: SheetJS 0.18.5 under the Apache License 2.0, and the Instrument Sans, Newsreader and JetBrains Mono fonts under the SIL Open Font License 1.1, with their licence files in `deploy/onprem-kit/site/`.
