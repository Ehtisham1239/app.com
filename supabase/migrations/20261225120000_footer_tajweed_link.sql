-- 25 Dec 2026 (owner, written request in chat to improve crawling). The Tajweed classes page had no link from the
-- footer or the courses page, so search engines rarely visited it. It goes after "Quran Reading with Tajweed".
-- Running this twice changes nothing.
do $$
begin
  if not exists (select 1 from public.menu_items where menu = 'footer_courses' and href = '/courses/tajweed') then
    update public.menu_items set sort_order = sort_order + 1 where menu = 'footer_courses' and sort_order >= 3;
    insert into public.menu_items (menu, label, href, sort_order)
    values ('footer_courses', 'Online Tajweed classes', '/courses/tajweed', 3);
  end if;
end $$;
