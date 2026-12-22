#!/bin/sh
# Imports credentials and workflows into the local n8n, then publishes them.
set -eu
umask 077

DEFAULT_SITE_URL="http://host.docker.internal:3211"
work_dir="$(mktemp -d)"
trap 'rm -rf "$work_dir"' EXIT

node -e '
const credential = (id, name, hmacSecret) => ({
  id, name, type: "crypto", data: { hmacSecret },
})
process.stdout.write(JSON.stringify([
  credential("lendloopOutbound", "LendLoop: Convex to n8n", process.env.CONVEX_TO_N8N_SECRET),
  credential("lendloopInbound", "LendLoop: n8n to Convex", process.env.N8N_TO_CONVEX_SECRET),
]))' > "$work_dir/credentials.json"
n8n import:credentials --input="$work_dir/credentials.json"

mkdir "$work_dir/workflows"
for workflow in /setup/workflows/*.json; do
  sed "s#$DEFAULT_SITE_URL#$CONVEX_SITE_URL#g" "$workflow" \
    > "$work_dir/workflows/$(basename "$workflow")"
done
n8n import:workflow --separate --input="$work_dir/workflows"

for workflow_id in lendloopErrors lendloopEvents lendloopReminders; do
  n8n publish:workflow --id="$workflow_id"
done
