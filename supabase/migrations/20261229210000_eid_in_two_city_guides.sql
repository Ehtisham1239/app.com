-- 29 Dec 2026: the texts of Sydney and Brisbane still gave Tuesday 9 March for Eid al-Fitr. By the rule of the Australian Fatwa Council
-- Wednesday 10 March is more likely (src/lib/ramadan.js), as the page on Ramadan in Australia and the country page say.
update public.pages
set body_html = replace(body_html, 'Eid al-Fitr is expected around Tuesday 9 March.', 'Eid al-Fitr is expected on Wednesday 10 March, perhaps a day earlier.')
where slug in ('locations-australia-sydney', 'locations-australia-brisbane')
  and body_html like '%Eid al-Fitr is expected around Tuesday 9 March.%';
