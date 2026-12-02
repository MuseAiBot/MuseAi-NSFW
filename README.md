<div align="center">
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:7c5cfc,100:f472b6&height=180&section=header&text=MuseAi-NSFW&fontSize=42&fontColor=ffffff&animation=fadeIn" alt="MuseAi-NSFW banner" />
# MuseAi-NSFW
![Neutral dark archive banner with locked folder motif](assets/hero.svg)

> AFI / DATA — a plain static HTML age-gated archive with project notes, sources, and support pages. No build step.
![Muse AI](https://img.shields.io/badge/Muse%20AI-7c5cfc?style=for-the-badge)
![museai](https://img.shields.io/badge/museai-7c5cfc?style=flat-square)
![FedPromptly](https://img.shields.io/badge/FedPromptly-fedpromptly.com-ff7a59?style=flat-square)

## Preview

![afi-mark](assets/afi-mark.svg)

![caution-sticker](assets/caution-sticker.svg)
</div>
---

# AFI / DATA — static archive

Upload the contents of this folder to GitHub Pages or Cloudflare Pages. The site is intentionally plain static HTML: no build command, no clean/pretty URL rewrites, and no hosted Manus URL.

## Entry points

- `index.html` — main age-gated archive
- `about.html` — project notes
- `sources.html` — source and editorial notes
- `support.html` — age-gated support page with no payment widget
- `auth-widgets.html` — age-gated Supabase account/email-list access and a local community invite dialog
- `leave.html` — local exit page
- `404.html` — static not-found page

All visual assets are local in `assets/`. The source HTML/data was retained and upgraded with a non-orbital animated background, symbol favicon, promo graphics, looping ticker, and explicit `.html` navigation.

## Auth widget configuration

`auth-widgets.html` uses the supplied Supabase project URL and publishable browser key through the official Supabase JS CDN. The browser key is intended for public client-side use; never replace it with a Supabase service-role key. The “email list” control creates or signs into confirmed Supabase Auth accounts. It does not itself send newsletter campaigns; connect a separate compliant delivery provider or workflow if that is required.


## Footer visibility

The animated FED-OS footer contains public landing pages and short icon buttons. Facebook, personal Substack, and the Matrix room are not public footer links. The Matrix room is handled by `private-communities.html`, which requires 18+ confirmation and an eligible country selection.
