# BitLinks

BitLinks is a Next.js URL shortener. It stores links in MongoDB and redirects
short paths such as `https://your-domain.vercel.app/abc123` to their saved
destination.

## Run locally

Requirements: Node.js 20.9 or later, npm, and a MongoDB database.

```bash
npm install
```

Copy `.env.example` to `.env.local` and set `MONGODB_URI` there. In
PowerShell, use `Copy-Item .env.example .env.local`. Then start the app:

```bash
npm run dev
```

The app uses the `bitlinks` database and creates a unique index on the `url`
collection's `shorturl` field when the first link is created.

## Deploy to Vercel

1. Import this repository into Vercel. The repository root is the Next.js
   project root; keep the Vercel Root Directory set to `.`.
2. Add `MONGODB_URI` under **Project Settings → Environment Variables** for
   Production (and Preview/Development if needed).
3. Ensure your MongoDB provider permits connections from your Vercel
   deployment, using the provider's recommended network access configuration.
4. Deploy. Vercel detects Next.js automatically; no custom build command or
   `vercel.json` is required.

The app can build without `MONGODB_URI`, but link creation and redirects return
a clear configuration error until the variable is set.

## API

`POST /api/generate` accepts JSON containing a destination `url` and an
optional custom `slug`:

```json
{ "url": "https://example.com/article", "slug": "my-article" }
```

Only HTTP and HTTPS destinations are accepted. Generated and custom slugs are
unique; a duplicate custom slug returns `409`.
