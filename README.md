<img src="public/bd_name_logo_blue.png" style="width: 20rem; text-align: center;" />
<hr/>
Source code for the official BlueDraft website.
Visit: https://www.bluedraftengineering.com/

## Maintenance mode

All visitors can be shown a maintenance page (`src/app/maintenance`) instead of the site. This is handled by `src/middleware.ts`.

| Action | How |
| --- | --- |
| **Turn on** | Set the environment variable `MAINTENANCE_MODE=true` (Vercel → Project → Settings → Environment Variables), then redeploy. |
| **Roll back** | Delete the variable (or set it to `false`), then redeploy. |
| **See the real site while it's on** (optional) | Set `MAINTENANCE_BYPASS_TOKEN=<secret>`, then visit `/?bypass=<secret>` once. A cookie keeps the bypass active in that browser. |

While maintenance mode is on, every route returns the maintenance page with HTTP `503` and a `Retry-After` header, so search engines treat the downtime as temporary. While it's off, `/maintenance` redirects to `/`.

Local test: `MAINTENANCE_MODE=true npm run build && MAINTENANCE_MODE=true npm start`
