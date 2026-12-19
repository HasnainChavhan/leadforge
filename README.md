# LeadForge — Local-First Organization Research

A local-first organization research workspace that imports JSON or CSV records, validates and filters datasets, and exports matching records without sending them to a model service.

**Current status:** Verified live browser-based data import, filtering and export; included records are fictional.

[Project directory](https://hasnainchavhan.github.io/#projects) · [Deployment and verification map](https://github.com/HasnainChavhan/HasnainChavhan.github.io/blob/main/docs/DEPLOYMENT_STATUS.md)

A lightweight organization research workspace. Search and filter a dataset that you supply, then export matching rows as CSV.

The included records are **fictional** and contain no phone numbers, email addresses, or claims about real business prospects. The original `lead_generator (3).html` is retained as a historical Gemini prototype: it generates unverified suggestions and must not be treated as contact discovery. Do not enter an API key into an unreviewed browser application.

## Try it

**[Live complete workspace](https://hasnainchavhan.github.io/apps/leadforge/)** — deployed using the existing portfolio Pages host. Search and custom dataset import were verified in a browser. Or run locally using the instructions below.

```bash
git clone https://github.com/HasnainChavhan/leadforge-ai.git
cd leadforge-ai
python -m http.server 8000
```

Open http://localhost:8000. No dependency installation or API key required.

## Architecture

```mermaid
flowchart LR
 A[Fictional sample or provided JSON] --> B[Validate records]
 B --> C[Local keyword and sector filter]
 C --> D[Results]
 C --> E[Escaped CSV export]
```

Accepted dataset: a JSON array of up to 1,000 objects, each with nonempty string fields `company`, `sector`, `location`, and `need`. The demo processes data only in memory. Do not load confidential or unauthorized information.

## Testing

```bash
node tests.js
node --check app.js
```

Tests cover search, schema validation, CSV escaping and formula-injection protection.

## Deployment

The `index.html`, `style.css`, and `app.js` files form a static application. Deploy from the repository root via a static host such as GitHub Pages. No backend or credentials should be configured. The verified hosted workspace is available at https://hasnainchavhan.github.io/apps/leadforge/.

## Limitations

This is an organization research and filtering tool, not an AI-powered verified lead database. It does not send messages, search the web, collect personal contact details, or validate supplied claims. CSV output neutralizes common spreadsheet formula prefixes; continue treating unknown spreadsheets with care.

Maintainer: [Hasnain Chavhan](https://github.com/HasnainChavhan).
