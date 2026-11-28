# AWS demo kit

The browser-only cockpit on AWS Amplify Hosting, plus the pieces for AI on Amazon Bedrock.

| File | What it does |
| --- | --- |
| `deploy-amplify.sh` | Deploys `cockpit-site.zip` to Amplify Hosting behind a password prompt. Needs the AWS CLI, AWS credentials in the environment, and `DEMO_USER` and `DEMO_PASS` for the prompt. Nothing secret is stored in the script. |
| `iam-policy-claude-deployer.json` | Least-privilege policy for the user who runs the deploy script |
| `iam-policy-bedrock-claude.json` | Lets the Bedrock adapter call Claude models on Amazon Bedrock |
| `bedrock-adapter/` | A Lambda that calls Claude on Bedrock with its execution role, so no keys reach the browser. Build it with `build.sh`. |
| `teams-app/` | Teams app manifest and icons for the AWS demo. `../onprem-kit/teams/` rebuilds the app for PMI's own server. |

Before deploying, put the cockpit in the zip the script expects:

```bash
cp ../../cockpit/index.html index.html && zip cockpit-site.zip index.html
```
