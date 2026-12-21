-- 21 Dec 2026 (owner: full authority, "linking or urls bi theek kro"). Blog bodies carried ~300 internal links written as
-- <a target="_blank" rel="noopener noreferrer nofollow" href="https://www.onlinequrancollege.com/..."> (or "/..."). A nofollow on
-- the site's own links stops link equity flowing between guides, courses and the trial page, and new-tab opens hurt
-- navigation. Only the exact internal forms are rewritten to plain relative links; external links keep their attributes.
-- Idempotent: rows without the pattern are untouched.
update public.blog_posts
set body_html = regexp_replace(
      regexp_replace(body_html,
        '<a target="_blank" rel="noopener noreferrer nofollow" href="https://www\.onlinequrancollege\.com/', '<a href="/', 'g'),
      '<a target="_blank" rel="noopener noreferrer nofollow" href="/', '<a href="/', 'g')
where body_html like '%<a target="_blank" rel="noopener noreferrer nofollow" href="https://www.onlinequrancollege.com/%'
   or body_html like '%<a target="_blank" rel="noopener noreferrer nofollow" href="/%';
