# Source-to-Pay Cockpit: on-premises kit

For PMI's IT team. This kit puts the cockpit **demo** on PMI's own web servers and rebuilds the Teams app for that address.

It is the browser-only demo: fictional PMI-style data, rule-based agents instead of AI, and each person's work stays in their own browser. The live, connected cockpit (backend, database, single sign-on and private links to the AI: Claude on Amazon Bedrock and GPT on Azure OpenAI) is described in the deployment proposal, on the slide "Running it on PMI's own servers".

## What is in the kit

| Folder | What it is |
| --- | --- |
| `site/` | The cockpit demo: `index.html` with its fonts and the SheetJS spreadsheet reader stored locally, so the page makes no requests outside PMI |
| `nginx/` | Settings for an NGINX web server: HTTPS, and headers that let Teams show the page |
| `iis/` | The same settings for IIS, as a `web.config` file |
| `container/` | A Dockerfile and NGINX settings for PMI's Kubernetes or OpenShift platform |
| `teams/` | The Teams app template, icons and two scripts that build the app package for PMI's address |

## 1. Choose an address and a certificate

- Pick an internal host name, for example `s2p-cockpit.<PMI internal domain>`, and add it to PMI's DNS.
- Issue an HTTPS certificate for it from PMI's own certificate authority. Teams loads only HTTPS pages, and PMI devices must trust the certificate.

## 2. Put the site on a web server (pick one)

**NGINX**
1. Copy the contents of `site/` to `/var/www/s2p-cockpit`.
2. Copy `nginx/s2p-cockpit.conf` to `/etc/nginx/conf.d/` and replace the host name and certificate paths.
3. Run `nginx -t && nginx -s reload`.

**IIS**
1. Create a site whose folder holds the contents of `site/`.
2. Copy `iis/web.config` into that folder, next to `index.html`.
3. Add an HTTPS binding with the certificate.

**Container**
1. From the kit's top folder: `docker build -f container/Dockerfile -t s2p-cockpit-demo:1.1 .`
2. Run it on port 8080 behind PMI's ingress or load balancer, which handles HTTPS.
3. If PMI has an approved NGINX base image, use it in place of the one in the Dockerfile.

## 3. Check it

- Open `https://<host>/` from a PMI laptop. The sign-in page should appear in the cockpit's own fonts.
- Sign in with a demo username from the user guide. Ask the cockpit owner for the password.
- In the browser's developer tools, the Network tab should show no requests leaving PMI.
- Limit access to PMI's networks, with the commented `allow` and `deny` lines in the NGINX file or IP restrictions in IIS. The cockpit's own sign-in is a demo, not security.

## 4. Build and add the Teams app

- Linux or macOS: `teams/build-teams-app.sh https://<host>/`
- Windows: `teams\build-teams-app.ps1 -Url https://<host>/`

Each script writes `cockpit-teams-app-<host>.zip` into `teams/`. In the Teams admin center, go to Teams apps, Manage apps, Upload new app, and allow the app in the app permission policy. The package keeps the app id of the earlier demo package and has version 1.1.0: if that package is already uploaded, open the existing app and upload this file as its new version. People then find **S2P Cockpit** under Apps, add it and pin it.

## Notes

- Teams shows the page inside a frame. The web server settings let only `teams.microsoft.com`, `*.teams.microsoft.com` and `*.cloud.microsoft` frame it. Check Microsoft's current list of Teams hosts before going live.
- The demo runs without AI. In the live version, AI requests leave PMI only over private links to Claude on Amazon Bedrock and GPT on Azure OpenAI, in PMI's own AWS and Azure accounts. See the deployment proposal and the administrator slide in the user guide.
- Third-party files: SheetJS 0.18.5 under the Apache License 2.0 (`site/vendor/SHEETJS-LICENSE.txt`). The Instrument Sans, Newsreader and JetBrains Mono fonts under the SIL Open Font License 1.1 (`site/fonts/OFL-*.txt`).
- Checked before handover: the site loads with no requests outside PMI, the Linux Teams script builds a valid package, and both NGINX files parse. Not run here: IIS, the container build and the Windows script.
