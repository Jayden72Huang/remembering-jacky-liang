# remembering-jacky-liang
纪念梁杰财 · An independent bilingual memorial and directory of support resources.

## Build

Use Node.js 22.19 or newer. Run `npm ci`, `npm run build` and `npm run check`. The static export contains Chinese and English home, help and complaint draft pages. The build verifies the two existing memorial images by SHA-256, fetching missing files from the original site. The images are excluded from Git.

## Runtime

Static assets and a single candle API run on Cloudflare Workers. The server requires private bindings `CANDLE_DATABASE_URL`, `CANDLE_SCOPE` (expected database, restricted role and schema separated by colons), and `CANDLE_SITE_ORIGIN` (exact HTTPS origin without a trailing slash). Supply them separately from source and build output. Without the database bindings the counter reports unavailable.

Drafting and resource selection stay in the browser. This build has no case intake, external drafting service or project email delivery.
