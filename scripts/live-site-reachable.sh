#!/usr/bin/env bash
# Some GitHub machines cannot open a connection to the host, or lose many of them, while the site is up for everyone else: on
# 25 Dec 2026 five of six jobs on Amazon's us-west-2 machines failed that way and none of the Azure ones did. On 28 Dec three jobs on
# such machines got through at the first try, and the screen-size check then ran for 45 minutes until it was stopped. One lucky
# connection is therefore not enough: twenty are opened, one after the other, and a machine that loses three of them is left out.
# Writes reachable=yes|no as a step output, so a job can tell such a machine apart from a broken site.
set -uo pipefail
site="https://www.onlinequrancollege.com/robots.txt"
opened=0 lost=0
while ((opened + lost < 20 && lost < 3)); do
  if curl -sS --connect-timeout 10 --max-time 30 -o /dev/null "$site"; then
    opened=$((opened + 1))
  else
    lost=$((lost + 1))
    sleep "${RETRY_DELAY:-10}"
  fi
done
if ((lost < 3)); then
  echo "reachable=yes" >> "${GITHUB_OUTPUT:-/dev/stdout}"
  exit 0
fi
echo "reachable=no" >> "${GITHUB_OUTPUT:-/dev/stdout}"
if ((opened == 0)) && [[ "${GITHUB_JOB:-}" == *-second-machine ]]; then
  echo "::error title=The live site cannot be reached::Two machines could not connect. Treat this as an outage until the site opens for you."
  exit 1
fi
echo "::warning title=This machine cannot be used to check the live site::It lost 3 connections and opened $opened. The checks of this job were not run here. production-smoke and the scheduled audits repeat on a second machine, which fails if it cannot connect at all."
