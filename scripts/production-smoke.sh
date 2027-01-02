#!/usr/bin/env bash
# Read-only checks of the live site after a merge. Run by the production-smoke jobs in .github/workflows/oqc-quality-checks.yml;
# also usable by hand: bash scripts/production-smoke.sh
set -euo pipefail
base="https://www.onlinequrancollege.com"
work=$(mktemp -d)
fail() { echo "::error::$1"; exit 1; }
page() { curl -fsS --retry 6 --retry-delay 10 "$base$1" -o "$2"; }

echo "== The deployment has reached production"
ready=0
for attempt in $(seq 1 30); do
  home_status=$(curl -sS --connect-timeout 10 --max-time 30 -o "$work/home.html" -w '%{http_code}' "$base/" || true)
  australia_status=$(curl -sS --connect-timeout 10 --max-time 30 -o "$work/australia.html" -w '%{http_code}' "$base/locations/australia" || true)
  if [ "$home_status" = "200" ] && [ "$australia_status" = "200" ] \
    && grep -Fq "Arrange online Quran classes from Perth" "$work/australia.html" \
    && grep -Fq "city=Perth" "$work/australia.html"; then ready=1; break; fi
  sleep 10
done
test "$ready" = "1" || fail "The home page or the Australia page did not answer with its content"

echo "== Public routes answer 200"
for path in /reviews /free-trial /locations/united-kingdom /locations/united-states /locations/canada /locations/australia /locations/united-arab-emirates /robots.txt /sitemap.xml; do
  status=$(curl -sS --retry 6 --retry-delay 10 -o "$work/response" -w '%{http_code}' "$base$path")
  test "$status" = "200" || fail "$path returned $status"
done

echo "== A city guide, its table and the Maghrib times are server-rendered"
page /locations/united-states/chicago "$work/city.html"
for text in 'aria-label="Local guide for Chicago"' 'Maghrib begins at sunset' 'class="article-table-scroll"'; do
  grep -Fq "$text" "$work/city.html" || fail "Missing on the Chicago page: $text"
done
table_count=$(grep -o '<table' "$work/city.html" | wc -l)
test "$table_count" -ge 2 || fail "Expected the sunset table and the table in the guide, found $table_count"

echo "== Old pricing address, canonical and course links"
pricing_redirect=$(curl -sS -o /dev/null -w '%{http_code} %{redirect_url}' "$base/pricing/")
test "$pricing_redirect" = "308 $base/pricing" || fail "/pricing/ -> $pricing_redirect"
page /pricing "$work/pricing.html"
grep -Fq "rel=\"canonical\" href=\"$base/pricing\"" "$work/pricing.html" || fail "The pricing page lost its canonical address"
page /courses/noorani-qaida "$work/course.html"
grep -Fq 'href="/locations/united-arab-emirates"' "$work/course.html" || fail "The course page lost its country links"

echo "== An old link to the bare domain reaches its page on www in one stop"
for attempt in $(seq 1 30); do
  old_link=$(curl -sS --connect-timeout 10 --max-time 30 -o /dev/null -w '%{http_code} %{redirect_url}' "https://onlinequrancollege.com/book-now/" || true)
  if [ "$old_link" = "308 $base/free-trial" ]; then break; fi
  sleep 10
done
test "$old_link" = "308 $base/free-trial" || fail "https://onlinequrancollege.com/book-now/ -> $old_link"

echo "== Review short links lead to the review page"
for path in /review /copoloit; do
  result=$(curl -sS -o /dev/null -w '%{http_code} %{redirect_url}' "$base$path")
  case "$result" in
    "308 $base/reviews"|"307 $base/reviews") ;;
    *) fail "Unexpected redirect for $path: $result" ;;
  esac
done
echo "== The home page answers its lesson heading, and the verse leads to its surah"
# 2 Jan 2027 (#578). The loop allows for the minute or two the host needs to swap in a new build after a merge.
home_ok=0
for attempt in $(seq 1 30); do
  curl -sS --connect-timeout 10 --max-time 30 -o "$work/home.html" "$base/" || true
  if grep -Fq "Each lesson is a live video call of 30 minutes with one teacher and one learner." "$work/home.html" \
    && grep -Fq 'href="/surahs/al-alaq#text"' "$work/home.html"; then home_ok=1; break; fi
  sleep 10
done
test "$home_ok" = "1" || fail "The home page lost the answer under its lesson heading or the link from Qur’an 96:1"
! grep -Fq "Ijazah teachers" "$work/home.html" || fail "The home page claims Ijazah teachers again; one public profile lists an ijazah"

echo "== Market pages name their own English"
# 2 Jan 2027: the page schema said en-GB on the US page, whose hreflang is en-US.
curl -sS --connect-timeout 10 --max-time 30 -o "$work/us-hub.html" "$base/locations/united-states" || fail "The US page did not answer"
grep -Fq '"inLanguage":"en-US"' "$work/us-hub.html" || fail "The US page schema does not say en-US"
grep -Fq 'property="og:locale" content="en_US"' "$work/us-hub.html" || fail "The US page Open Graph locale is not en_US"

rm -rf "$work"
echo "All live checks passed"
