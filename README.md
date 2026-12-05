# ZephAI documentation

Static documentation and product site for ZephAI, published at https://zephai.dakidarts.com.

## Local preview

```bash
python3 -m http.server 8080
# open http://localhost:8080/
```

## Source of truth

These HTML files are generated from the main ZephAI repository by `scripts/build_documentation.py`. Edit that source and regenerate rather than editing the generated files by hand. This directory is its own Git repository for Cloudflare Pages.

## Cloudflare Pages

Build command: none. Output directory: repository root. `_headers` and `404.html` are included. Add the `zephai.dakidarts.com` custom domain in Pages after connecting the repo.
