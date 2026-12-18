-- Privacy policy: describe passing the Meta click ID (fbclid) to the admissions system (owner approval in chat, 18 Dec 2026).
update public.pages
set body_html = replace(body_html, 'We do not create a visitor ID or send these values to an advertising platform from this website.', 'We do not create a visitor ID. If you arrive from a Meta (Facebook or Instagram) advertisement, the Meta click identifier (fbclid) is included with your enquiry and passed to our admissions system, which may use it together with your contact details to tell Meta that an enquiry or enrolment resulted from that advertisement. We do not send these values to any other advertising platform from this website.')
where slug='privacy-policy' and locale='en' and deleted_at is null
  and body_html like '%We do not create a visitor ID or send these values to an advertising platform from this website.%';
