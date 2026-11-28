#!/usr/bin/env bash
# Deploys cockpit-site.zip to AWS Amplify Hosting, behind a password.
# Needs: the AWS CLI, credentials in the environment (AWS_ACCESS_KEY_ID,
# AWS_SECRET_ACCESS_KEY, AWS_DEFAULT_REGION), and the demo login for the
# password prompt in DEMO_USER and DEMO_PASS. Safe to run again: it reuses the app.
set -euo pipefail

APP_NAME="stp-cockpit-demo"
BRANCH="main"
ZIP="$(dirname "$0")/cockpit-site.zip"
: "${DEMO_USER:?Set DEMO_USER, the username for the site's password prompt}"
: "${DEMO_PASS:?Set DEMO_PASS, the password for the site's password prompt}"

echo "Account: $(aws sts get-caller-identity --query Account --output text), region: ${AWS_DEFAULT_REGION:-us-east-1}"

APP_ID=$(aws amplify list-apps --query "apps[?name=='${APP_NAME}'].appId | [0]" --output text)
if [ -z "$APP_ID" ] || [ "$APP_ID" = "None" ]; then
  APP_ID=$(aws amplify create-app --name "$APP_NAME" --query app.appId --output text)
  echo "Created Amplify app $APP_ID"
fi
aws amplify get-branch --app-id "$APP_ID" --branch-name "$BRANCH" >/dev/null 2>&1 \
  || aws amplify create-branch --app-id "$APP_ID" --branch-name "$BRANCH" >/dev/null

# Password-protect the whole site (the cockpit's own sign-in is not real security).
CREDS=$(printf '%s:%s' "$DEMO_USER" "$DEMO_PASS" | base64 | tr -d '\n')
aws amplify update-branch --app-id "$APP_ID" --branch-name "$BRANCH" \
  --enable-basic-auth --basic-auth-credentials "$CREDS" >/dev/null

read -r JOB_ID UPLOAD_URL < <(aws amplify create-deployment --app-id "$APP_ID" --branch-name "$BRANCH" \
  --query '[jobId,zipUploadUrl]' --output text)
curl -sS --fail -X PUT -H "Content-Type: application/zip" --upload-file "$ZIP" "$UPLOAD_URL"
aws amplify start-deployment --app-id "$APP_ID" --branch-name "$BRANCH" --job-id "$JOB_ID" >/dev/null

for _ in $(seq 1 40); do
  STATUS=$(aws amplify get-job --app-id "$APP_ID" --branch-name "$BRANCH" --job-id "$JOB_ID" \
    --query job.summary.status --output text)
  echo "Deployment: $STATUS"
  [ "$STATUS" = "SUCCEED" ] && break
  [ "$STATUS" = "FAILED" ] && { echo "Deployment failed"; exit 1; }
  sleep 5
done

DOMAIN=$(aws amplify get-app --app-id "$APP_ID" --query app.defaultDomain --output text)
echo "Live at: https://${BRANCH}.${DOMAIN}"
