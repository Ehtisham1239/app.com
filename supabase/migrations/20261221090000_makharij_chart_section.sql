-- 21 Dec 2026 (owner, written request in chat: "site ko end to end audit krka isko mazeed improve krka best bnao").
-- Search Console 21 Nov - 18 Dec 2026: "makharij" (201 impressions, position 9.5), "makharij meaning" (70),
-- "makhraj" (21), "makharij chart", "makhraj of arabic letters" all sit at the foot of page one with almost no clicks.
-- The guide names the five areas but has no letter-by-letter chart. This adds one: the standard 17 points, no rulings.
-- Idempotent and CMS-safe: runs only if the article still has the original heading and no chart yet.
update public.blog_posts
set body_html = replace(
  body_html,
  '<h2>Letters beginners often confuse</h2>',
  $h$<h2>Makharij chart: all 17 points and their letters</h2>
<p>This is the scheme most Tajweed teachers use. Your teacher may count a point slightly differently, so treat it as a map and let your teacher show you each sound.</p>
<table><thead><tr><th>Area</th><th>Point</th><th>Letters</th></tr></thead><tbody>
<tr><td>Al-Jawf (empty space)</td><td>1. The empty space of the mouth and throat</td><td>Long vowels: ا و ي (when they lengthen a sound)</td></tr>
<tr><td rowspan="3">Al-Halq (throat)</td><td>2. Deepest part of the throat</td><td>ء ه</td></tr>
<tr><td>3. Middle of the throat</td><td>ع ح</td></tr>
<tr><td>4. Part of the throat nearest the mouth</td><td>غ خ</td></tr>
<tr><td rowspan="10">Al-Lisan (tongue)</td><td>5. Back of the tongue, with the soft palate</td><td>ق</td></tr>
<tr><td>6. Back of the tongue, a little forward of qaf</td><td>ك</td></tr>
<tr><td>7. Middle of the tongue, with the hard palate</td><td>ج ش ي</td></tr>
<tr><td>8. Side of the tongue, with the upper molars</td><td>ض</td></tr>
<tr><td>9. Edge of the tongue, with the gums of the upper front teeth</td><td>ل</td></tr>
<tr><td>10. Tip of the tongue, just below the point of lam</td><td>ن</td></tr>
<tr><td>11. Tip of the tongue, a little further back than noon</td><td>ر</td></tr>
<tr><td>12. Tip of the tongue, with the roots of the upper front teeth</td><td>ط د ت</td></tr>
<tr><td>13. Tip of the tongue, with the edges of the upper front teeth</td><td>ظ ذ ث</td></tr>
<tr><td>14. Tip of the tongue, near the lower front teeth (the whistling letters)</td><td>ص س ز</td></tr>
<tr><td rowspan="2">Ash-Shafatan (lips)</td><td>15. Inside of the lower lip, with the tips of the upper front teeth</td><td>ف</td></tr>
<tr><td>16. Both lips</td><td>ب م و</td></tr>
<tr><td>Al-Khayshum (nasal passage)</td><td>17. The nose, for the nasal sound (ghunnah)</td><td>Ghunnah of noon and mim</td></tr>
</tbody></table>
<p>The tongue holds ten of the seventeen points and eighteen letters, which is why most pronunciation corrections happen there. Learn one area at a time, and ask your teacher to say each letter with the same short vowel so that you are listening for one thing only.</p>
<h2>Letters beginners often confuse</h2>$h$)
where slug = 'makharij-explained-for-beginners'
  and locale = 'en'
  and body_html like '%<h2>Letters beginners often confuse</h2>%'
  and body_html not like '%Makharij chart: all 17 points%';
