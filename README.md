# printnest-tap
NFC tap pages for PrintNest products (GitHub Pages).
- `xmas/` – Christmas ornament page. Tag URL: `https://wengquan1119.github.io/printnest-tap/xmas/?n=Name`
- `answers/` – 答案之书 Book of Answers. Hold the book 3 s for a random answer (300 original short bilingual answers in `answers.js`), read aloud automatically in the chosen language (中/EN toggle, defaults to the phone's language; mute button top-right) using recorded voices in `answers/audio/` (Azure 晓晓 + Aria Dragon HD, made with `tools/make-voices/`), falling back to the phone's own voice if a file is missing. Tag URL: `https://bookofanswerstap.netlify.app/answers/` (Netlify, auto-deploys from main)
