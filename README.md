<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo-light.svg">
    <source media="(prefers-color-scheme: light)" srcset="assets/logo-color.svg">
    <img src="assets/logo-color.svg" alt="ZephAI" width="260">
  </picture>
</p>

<p align="center"><strong>The Django template for hybrid AI marketplaces.</strong></p>

<p align="center">
  <img src="assets/zephai-preview.jpg" alt="ZephAI — Run the AI Marketplace Business" width="100%">
</p>

<p align="center">
  <a href="https://demo-zephai.dakidarts.com"><img alt="Live demo" src="https://img.shields.io/badge/Live_demo-demo--zephai.dakidarts.com-51bf85?style=flat-square"></a>
  <a href="https://zephai.dakidarts.com"><img alt="Documentation" src="https://img.shields.io/badge/Docs-zephai.dakidarts.com-0f1b15?style=flat-square"></a>
  <a href="https://www.codester.com/items/78329/zephai-hybrid-ai-marketplace-django-template"><img alt="Buy on Codester" src="https://img.shields.io/badge/Codester-Buy_template-51bf85?style=flat-square"></a>
  <a href="https://dakidarts.com/shop/zephai"><img alt="Buy on Dakidarts" src="https://img.shields.io/badge/Dakidarts-Buy_template-0f1b15?style=flat-square"></a>
</p>

<p align="center">
  <img alt="Django 5.2" src="https://img.shields.io/badge/Django-5.2-0C4B33?style=flat-square&logo=django&logoColor=white">
  <img alt="Python 3.11 to 3.14" src="https://img.shields.io/badge/Python-3.11%20%E2%80%93%203.14-3776AB?style=flat-square&logo=python&logoColor=white">
  <img alt="PostgreSQL 14+" src="https://img.shields.io/badge/PostgreSQL-14%2B-4169E1?style=flat-square&logo=postgresql&logoColor=white">
  <img alt="272 tests passing" src="https://img.shields.io/badge/Tests-272%20passing-51bf85?style=flat-square">
  <img alt="Six locales including RTL" src="https://img.shields.io/badge/Locales-6%20%C2%B7%20RTL-51bf85?style=flat-square">
  <img alt="MCP ready" src="https://img.shields.io/badge/MCP-ready-0f1b15?style=flat-square">
  <img alt="Commercial license" src="https://img.shields.io/badge/License-Commercial-0f1b15?style=flat-square">
</p>

<p align="center">
  <a href="https://demo-zephai.dakidarts.com"><strong>Open the live demo</strong></a> ·
  <a href="https://zephai.dakidarts.com/overview.html"><strong>Read the manual</strong></a> ·
  <a href="https://www.codester.com/items/78329/zephai-hybrid-ai-marketplace-django-template"><strong>Buy on Codester</strong></a> ·
  <a href="https://dakidarts.com/shop/zephai"><strong>Dakidarts shop</strong></a>
</p>

---

ZephAI combines staff-listed and vendor-supplied AI models behind one metered, OpenAI-compatible gateway — with subscriptions, billing, vendor payouts, four studios, MCP and six locales in one codebase.

It is not a dashboard mockup. ZephAI ships the account, permission, settlement, audit and operations plumbing that usually turns a template into a quarter-long project.

## Buy ZephAI

| Store | Listing | Best for |
| --- | --- | --- |
| **Codester** | [ZephAI — Hybrid AI Marketplace Django Template](https://www.codester.com/items/78329/zephai-hybrid-ai-marketplace-django-template) | Marketplace checkout and buyer protection |
| **Dakidarts** | [ZephAI on Dakidarts](https://dakidarts.com/shop/zephai) | Direct purchase from the author |

Both listings ship the full Django source. The Dakid Arts edition adds LicenseHub activation; the Codester edition has no runtime license lock. The [live demo](https://demo-zephai.dakidarts.com) is read-only and needs no setup.

## What ships

| Surface | What it does |
| --- | --- |
| **Marketplace** | Staff and vendor listings, provider offers, benchmarks, comparisons, rankings, reviews and storefronts. |
| **Gateway** | OpenAI-compatible chat, embeddings and streaming with health-based failover, spend caps, request logs and one ledger row per call. |
| **Billing** | Plans, credits, invoices, Stripe and PayPal settlement, refunds, disputes, vendor payouts, tax forms and reconciliation. |
| **Studios** | Content Studio, Banner studio, Email studio and the media library with drafts, previews, revisions and test sends. |
| **MCP** | Streamable HTTP MCP server at `/mcp/` with tools, resources and prompts, using the same auth, limits and metering as the API. |
| **Operations** | Subscriber, vendor and staff consoles, moderation, support, telemetry, health, audit, alerts and deployment timers. |
| **Localisation** | English, French, Spanish, Portuguese, German and Arabic with RTL, localised sitemaps, hreflang and content translation. |

## Documentation

| Get started | Platform | Product | Operate |
| --- | --- | --- | --- |
| [Overview](overview.html)<br>[Installation](installation.html)<br>[Configuration](configuration.html)<br>[Rebranding](branding.html) | [Architecture](architecture.html)<br>[Workspaces & roles](workspaces.html)<br>[Gateway](gateway.html)<br>[MCP server](mcp.html) | [Content Studio](content-studio.html)<br>[Banner studio](banner-studio.html)<br>[Email studio](email-studio.html)<br>[Vendor console](vendors.html) | [Deployment](deployment.html)<br>[Internationalisation](i18n.html)<br>[Testing & QA](testing.html)<br>[Distribution](distribution.html) |

The full manual lives at **[https://zephai.dakidarts.com](https://zephai.dakidarts.com)**. The [features page](features.html) covers every surface, and the [screenshot gallery](screenshots.html) shows the running demo.

## Editions

| Edition | Runtime licensing | Best for |
| --- | --- | --- |
| **[Dakid Arts](https://dakidarts.com/shop/zephai)** | LicenseHub activation and validation | Commercial operators who need license enforcement |
| **[Codester](https://www.codester.com/items/78329/zephai-hybrid-ai-marketplace-django-template)** | No licensing app or runtime lock | Buyers who want the full source without licensing |
| **Demo** | Read-only public preview | Sales demos, review links and staging |

The build script produces all three archives from one source tree. The Codester edition is the full product without `apps/licensing`, the license page or runtime enforcement.

## Tech stack

Django 5.2 · Python 3.11–3.14 · SQLite / PostgreSQL · Gunicorn · Nginx · WhiteNoise · Stripe · PayPal · Flutterwave v4 credentials · bundled Font Awesome 6.7.2. No Node build step and no CDN fonts or icons.

## Preview locally

```bash
python3 -m http.server 8080
# open http://localhost:8080/
```

## Source of truth

This repository is generated from the main ZephAI checkout by `scripts/build_documentation.py`. Do not hand-edit the generated HTML. Regenerate from the main repository:

```bash
.venv/bin/python scripts/build_documentation.py
```

The landing page, features page, manual pages, screenshot gallery, search index, sitemap and this README are written together.

## Publish

The site is published with Cloudflare Pages:

```bash
git remote add origin git@github.com:dakidarts/zephai-docs.git
git push -u origin main
```

Build command: none. Output directory: repository root. `_headers`, `404.html`, `robots.txt` and `sitemap.xml` are included. Add the `zephai.dakidarts.com` custom domain in Pages.

## Notes

- Screenshots are captured at 1440×900 from the running demo — no mockups.
- Keep generated HTML out of manual edits; change the generator in the main repository.
- Run `python3 scripts/audit_ui.py` and `python3 scripts/audit_i18n.py` in the main repository before publishing.
- The public demo is read-only. Use the Codester or Dakid Arts edition for a real deployment.

---

<p align="center">
  <sub>Developed by <a href="https://dakidarts.com">Dakidarts®</a> · ZephAI v1.0.0 · Dakid Arts edition</sub>
</p>
