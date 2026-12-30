# Online Quran College -- documentation

Marketing site, CMS and lead handling for onlinequrancollege.com (Next.js, Supabase, Hostinger).

This directory is a wiki maintained by an LLM: linked markdown pages, nothing outside the
repository. The rules are in [`CLAUDE.md`](CLAUDE.md).

## Start here

1. [[lead-sync]] -- how leads reach HighLevel and admissions (more pages are added as work touches new areas)

---

## concepts

<!-- TODO: pages under Domain and product concepts. Mostly survive code changes. `- [[page-name]] -- one line` -->

## architecture

<!-- TODO: pages under System structure, data model, main flows. `- [[page-name]] -- one line` -->

## subsystems

- [[lead-sync]] -- durable outbox delivering leads to HighLevel and admissions email
- [[tracking]] -- Google tags, consent, and how a saved lead is counted once
- [[trial-form]] -- what the trial form asks and sends, what its address can fill in, and the floating buttons
- [[academic-subjects]] -- academic tuition category, its page and what it must not claim
- [[assistant-facts]] -- /llms-full.txt facts file that trains the Hatchium chatbot
- [[rich-tables]] -- tables, links and Arabic inside CMS text, and how they fit a phone
- [[tajweed-colours]] -- how the Quran examples in the Tajweed guides get their colours, and how the rules were checked
- [[surah-pages]] -- 45 surahs and passages with transliteration, meaning and rules: where each part comes from and how to add one
- [[lesson-plates]] -- the drawn charts and covers, and how to change or add one
- [[letter-finder]] -- the letters to tap in the makharij guide: data, drawing and tests
- [[article-practice]] -- the tests, quizzes, calculators and the check where to begin: where they stand and where their words come from
- [[site-look]] -- the board, the paper and the gold rules; which picture a page shows; reviews and the place search
- [[site-voice]] -- how the site's words and articles are written, where each text lives, the eight categories and which phrases a page must keep
- [[public-links]] -- the shared link component: when it preloads, and how the trial form keeps one address for search engines
- [[parent-portal-draft]] -- the parents' page is a draft: what that switches off, and how to open it again
- [[ramadan-pages]] -- where the dates, iftar times and the calendar come from, and what to change when a council announces or the month is over
- [[location-pages]] -- which places have a page, where the text comes from that keeps each one open to search, the Maghrib table
- [[markdown-copies]] -- the Markdown version of public pages that AI assistants can ask for
- [[teacher-excellence]] -- staff screen for teacher assessments and training, and who may read which rows

## decisions

- [[ai-admissions-audit-and-plan]] -- audit of the chatbot, courses and booking, and the phased plan for an AI admissions assistant

## reference

<!-- TODO: pages under Schemas, APIs, env vars -- documents you look values up in. `- [[page-name]] -- one line` -->

## operations

- [[mcp-servers]] -- free project MCP server (Chrome DevTools) for the SEO agent, and why paid ones are left out
- [[meta-description-audit]] -- Bing title/description length audit and where each kind of description is fixed
- [[package-updates]] -- how to take a security update safely, and what looks broken but is not
- [[change-notices]] -- how Bing (IndexNow) and Google (WebSub) hear about changed pages
- [[live-audit]] -- the read-only audit of the live site after each merge, and why a red run needs reading
- [[semrush-export-triage]] -- which Semrush issues are real on this site, which are owner decisions, and the bare-domain redirect
- [[site-address]] -- why every address is on www, how the bare domain, a slash at the end and the old WordPress names lead there, and what answers when there is no page

## history

<!-- TODO: pages under Development history, lessons, migrated records. `- [[page-name]] -- one line` -->

---

## Using this wiki

```
/docs-sync     right after a deploy or release -- reads only what changed since verified_at
/docs-lint     integrity check (orphans, broken links, broken sources, stale, unverified)
/docs-query    ask the docs. If it is not there, the answer says so
/docs-status   commits not yet reflected, stale pages, recent work
```

Every page carries `verified_at`, the commit it was checked against. Change code, run
`/docs-sync`.
