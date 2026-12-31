// The look shared by every lesson plate: the brand greens and golds, a mushaf border, a writing board and a notebook sheet.
import { readFileSync } from "node:fs";
import { colourWord } from "../../src/lib/tajweed-html.js";

const root = new URL("../../node_modules/", import.meta.url);
const face = (family, weight, file, range = "") => `@font-face{font-family:${family};font-weight:${weight};${range ? `unicode-range:${range};` : ""}src:url(data:font/woff2;base64,${readFileSync(new URL(file, root)).toString("base64")})}`;
const FONTS = [
  face("Quran", 400, "@fontsource/amiri-quran/files/amiri-quran-arabic-400-normal.woff2"),
  face("Amiri", 400, "@fontsource/amiri/files/amiri-arabic-400-normal.woff2"),
  face("Amiri", 700, "@fontsource/amiri/files/amiri-arabic-700-normal.woff2"),
  face("Outfit", "100 900", "@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2"),
  face("Inter", "100 900", "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2"),
  face("Inter", "100 900", "@fontsource-variable/inter/files/inter-latin-ext-wght-normal.woff2", "U+0100-02BA,U+1E00-1EFF"),
  face("Kalam", 400, "@fontsource/kalam/files/kalam-latin-400-normal.woff2"),
  face("Kalam", 700, "@fontsource/kalam/files/kalam-latin-700-normal.woff2"),
].join("");

const svg = (width, height, body) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}' viewBox='0 0 ${width} ${height}'>${body}</svg>`)}")`;
// An eight-pointed star between two dots, the way a printed mushaf edges its page. The tile fits 1200 x 800 and 1100 x 1200 exactly.
const BORDER = svg(50, 50, `<g fill='none' stroke='#dbb960' stroke-width='1.6'><path d='M25 10.6 29.2 14.8 35.1 14.8 35.1 20.7 39.4 25 35.1 29.2 35.1 35.1 29.2 35.1 25 39.4 20.7 35.1 14.8 35.1 14.8 29.2 10.6 25 14.8 20.7 14.8 14.8 20.7 14.8Z'/><path d='M3 25H10.6M39.4 25H47'/></g><circle cx='25' cy='25' r='3.8' fill='#dbb960'/><g fill='#dbb960'><circle cx='0' cy='25' r='2.8'/><circle cx='50' cy='25' r='2.8'/></g>`);
const STARS = svg(150, 150, `<g fill='none' stroke='#dbb960' stroke-width='1.1'><path d='M75 33 87.3 45.3H104.7V62.7L117 75 104.7 87.3V104.7H87.3L75 117 62.7 104.7H45.3V87.3L33 75 45.3 62.7V45.3H62.7Z'/><path d='M75 0V33M75 117V150M0 75H33M117 75H150M0 0 45.3 45.3M150 0 104.7 45.3M0 150 45.3 104.7M150 150 104.7 104.7'/></g>`);

export const CSS = `${FONTS}
*{box-sizing:border-box;margin:0;padding:0}
:root{--deep:#0d4a1c;--leaf:#0c6c0c;--bright:#249c0c;--gold:#c9a13b;--sun:#e8cf86;--cream:#fffaf0;--ink:#17231a;--soft:#4d6353}
body{width:var(--w);height:var(--h);overflow:hidden;font-family:Inter,sans-serif;color:var(--ink);-webkit-font-smoothing:antialiased}
.plate{position:relative;width:var(--w);height:var(--h);overflow:hidden}
.q{font-family:Quran;direction:rtl;font-weight:400}
.a{font-family:Amiri;direction:rtl;font-weight:700}
.tj-nasal{color:#187a0b}.tj-echo{color:#1a69b4}.tj-heavy{color:#1f3b82}.tj-stretch{color:#b5302a}.tj-merged{color:#8a938d}.tj-clear,.tj-stop{color:#a56c00}
.hand{font-family:Kalam;font-weight:400;line-height:1.15}
.mark{color:#a56c00}
/* A page of a mushaf */
.page{background:var(--deep)}
.page:before{content:"";position:absolute;inset:0;background-image:${BORDER};background-size:50px 50px}
.page>.leaf{position:absolute;inset:58px;background:var(--cream);border:3px solid var(--sun);outline:5px solid var(--deep);box-shadow:0 0 0 8px var(--gold)}
/* A writing board */
.board{background:radial-gradient(120% 120% at 20% 0%,#15602a 0%,var(--deep) 52%,#083314 100%);color:var(--cream)}
.board:before{content:"";position:absolute;inset:0;background-image:${STARS};background-size:150px 150px;opacity:.13}
.board>*{position:relative}
/* A light desk for the digital clocks (27 Dec 2026), the same ground as the light board on the site */
.desk{background:radial-gradient(120% 120% at 20% 0%,#f1f8e8 0%,var(--cream) 55%,#f5ecd3 100%)}
.desk:before{content:"";position:absolute;inset:0;background-image:${STARS};background-size:150px 150px;opacity:.3}
.desk>*{position:relative}
.library-plate{position:absolute;inset:92px 75px;display:grid;align-items:center;grid-template-columns:repeat(3,1fr);gap:32px}
.library-notebook{position:relative;display:grid;height:486px;align-content:space-between;justify-items:center;padding:56px 20px 46px;border-radius:14px 27px 27px 14px;border:2px solid #dfcc96;border-left:15px solid #c9a13b;background:linear-gradient(145deg,#fffdf5,#f8efd7);color:var(--deep);box-shadow:0 28px 38px -24px rgba(13,74,28,.42),inset -7px 0 0 #f0e3bd}
.library-notebook:first-child{transform:rotate(-5deg) translateY(18px)}
.library-notebook:last-child{transform:rotate(5deg) translateY(18px)}
.library-notebook-green{height:538px;border-color:#185a2a;border-left-color:#0a3515;background:linear-gradient(145deg,#26713a,var(--deep));color:var(--cream);box-shadow:0 32px 42px -24px rgba(13,74,28,.5),inset -7px 0 0 #1b6332}
.library-label{width:100%;border-top:2px solid var(--gold);padding-top:26px;text-align:center;font:650 37px/1.15 Outfit,sans-serif}
.library-letter{margin-top:28px;font-size:182px;line-height:1.2}
.library-reading{display:grid;width:76%;align-content:center;gap:24px}
.library-reading i,.library-hifz i:not(.box){display:block;border-radius:9px;height:9px;background:currentColor;opacity:.64}
.library-reading i:nth-child(2){width:80%;background:var(--sun)}
.library-reading i:nth-child(3){width:64%}
.library-hifz{align-self:center;display:grid;width:85%;gap:19px}
.library-hifz div{display:flex;align-items:center;gap:12px}
.library-hifz .box{flex:none;margin:0}
.library-hifz i:not(.box){width:100%;height:6px;color:var(--leaf)}
.course-plate{position:absolute;inset:90px 125px;display:grid;padding:16px 40px;grid-template-rows:repeat(3,1fr);border:3px solid #dccc9f;border-radius:27px;background:#fffdf5;box-shadow:0 28px 44px -28px rgba(13,74,28,.48)}
.course-plate>div{display:flex;align-items:center;gap:42px;padding-inline:18px;color:var(--deep);font:650 62px/1.1 Outfit,sans-serif}
.course-plate>div+div{border-top:2px solid #dfcf9c}
.course-plate-mark{display:grid;width:128px;height:120px;flex:none;align-content:center;justify-items:center;border-radius:19px;background:#e7efdd;color:var(--deep);font-size:86px}
.course-plate-mark.library-reading{gap:9px;justify-items:start;padding:27px}
.course-plate-mark.library-reading i{height:5px;width:100%}
.course-plate-mark.library-reading i:nth-child(2){width:78%;background:var(--leaf)}
.course-plate-mark.library-reading i:nth-child(3){width:62%}
.course-plate-mark .box{margin:0}
/* A notebook sheet */
.sheet{background:#fffdf8 linear-gradient(to bottom,transparent calc(100% - 2px),#cfe5c4 0) 0 20px/100% 100px}
.sheet:before{content:"";position:absolute;inset:0 auto 0 122px;width:3px;background:#e3c36f}
.sheet:after{content:"";position:absolute;inset:0;border:14px solid var(--deep);box-shadow:inset 0 0 0 4px var(--gold)}
.lines{position:absolute;left:158px;right:60px;top:20px;font-family:Kalam;font-size:58px;line-height:100px;color:#17452a;white-space:nowrap}
.lines b{font-weight:700;color:var(--leaf)}
.lines .a,.lines .q{line-height:1}
.box{display:inline-block;width:38px;height:38px;border:4px solid var(--gold);border-radius:9px;margin-right:24px;vertical-align:-3px}
.box.done{background:var(--bright);border-color:var(--bright);position:relative}
.box.done:after{content:"";position:absolute;left:10px;top:1px;width:9px;height:20px;border:solid #fff;border-width:0 6px 6px 0;transform:rotate(42deg)}
.fill{position:absolute;inset:78px;display:grid;place-items:center;text-align:center}
.src{font-family:Outfit;font-weight:600;color:var(--gold)}
.title{font-family:Outfit;font-weight:700;letter-spacing:-.5px;color:var(--deep)}
.ayah{display:inline-block;min-width:1.1em;text-align:center;font-family:Quran;color:var(--gold)}
svg.ink{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}
svg.ink path{fill:none;stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}
.note{position:absolute;white-space:nowrap}`;

/** Quran text coloured by the site's own rules, so a picture and an article never disagree. */
export const quran = (text, topics = ["echo", "noon", "ghunnah"]) => colourWord(text, ...topics);
export const ayahEnd = (n) => `<span class="ayah">\u06dd${String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d])}</span>`;
