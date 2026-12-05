# gymshan.com

Static multi-page website for Gymshan — gymnastics, adult gymnastics, calisthenics and hybrid training in Sri Lanka. Hosted on GitHub Pages (see `CNAME`).

## Structure
| URL | Purpose / main keyword |
|---|---|
| `/` | Home — gymnastics, calisthenics & hybrid training in Sri Lanka |
| `/gymnastics/` | Kids' gymnastics classes in Sri Lanka |
| `/adult-gymnastics/` | Adult gymnastics in Sri Lanka |
| `/calisthenics/` | Calisthenics training in Sri Lanka |
| `/hybrid-training/` | Hybrid training in Sri Lanka |
| `/blog/` + `/blog/<slug>/` | Articles |
| `/events/`, `/gear/`, `/about/`, `/contact/` | Supporting pages |

`sitemap.xml`, `robots.txt`, `404.html` and `site.webmanifest` are generated too.

## Editing the site
The HTML pages are **generated** — don't edit them by hand, edit the sources in `_src/` and rebuild:

```
node _src/build.js
```

(Needs Node.js only, no npm install.) Then commit and push everything.

- `_src/site.config.js` — phone, WhatsApp, **address** (fill this in for local SEO), social links.
- `_src/pages.js` — content of the main pages.
- `_src/posts/*.md` — blog posts.
- `styles.css`, `script.js` — shared design and behaviour.

### Add a blog post
1. Copy any file in `_src/posts/` and rename it, e.g. `handstand-tips.md` (the file name becomes the URL `/blog/handstand-tips/`).
2. Edit the front matter at the top (title, description, date `YYYY-MM-DD`, category, image = a Pexels photo ID, program = the page to promote).
3. Write the article in Markdown below the `---` (`## Heading`, `- list`, `**bold**`, `[link](/calisthenics/)`).
4. Run `node _src/build.js` — the post is added to the blog page, home page and sitemap automatically.

## Preview locally
Clean URLs need a local server (opening the file directly won't work):
```
python -m http.server 8000
```
then open http://localhost:8000

## After publishing
1. Add the site to **Google Search Console** and submit `https://gymshan.com/sitemap.xml`.
2. Create / verify a **Google Business Profile** with the same name, phone and address as the site.
3. Replace the Pexels stock photos with real Gymshan photos (and name the files descriptively, e.g. `adult-gymnastics-class-sri-lanka.webp`).
