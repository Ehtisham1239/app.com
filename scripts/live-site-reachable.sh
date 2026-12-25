#!/usr/bin/env bash
# Some GitHub machines cannot open a connection to the host at all while the site is up for everyone else: on 25 Dec 2026 five
# of six jobs on Amazon's us-west-2 machines failed that way and none of the Azure ones did. Writes reachable=yes|no as a step
# output, so a job can tell such a machine apart from a broken site.
set -uo pipefail
site="https://www.onlinequrancollege.com/robots.txt"
for attempt in 1 2 3; do
  if curl -sS --connect-timeout 10 --max-time 30 -o /dev/null "$site"; then
    echo "reachable=yes" >> "${GITHUB_OUTPUT:-/dev/stdout}"
    exit 0
  fi
  sleep "${RETRY_DELAY:-10}"
done
echo "reachable=no" >> "${GITHUB_OUTPUT:-/dev/stdout}"
echo "::warning title=This machine cannot connect to the live site::The checks of this job were not run here. production-smoke repeats on another machine and fails if that one cannot connect either."
