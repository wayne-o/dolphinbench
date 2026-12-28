# Deploying `dolphinbench.pollenapp.ai` on Vercel

This fork (`wayne-o/dolphinbench`) is pre-configured to serve the public **DolphinBench** leaderboard, 600-task dataset browser, and zero-LLM-cost sandboxed Python submission validator at **`https://dolphinbench.pollenapp.ai`**.

## What Was Customized for Pollen

1. **PR #18 Isolated Vercel Validator Fix Integrated (`website/api/submission_validator.py`, `website/package.json`)**:
   - Applied commit `3e6792d` (`fix/vercel-validator-isolated-imports`) so `python -I` preserves third-party grader package roots (`markdown_it`, `mdurl`, `yaml`), clamps `setrlimit` safely against hard limits, logs child validator failures to `stderr`, and bundles `.validation` automatically during `npm run docs`.
2. **Release Hash Sync (`website/content/official-results.json`, `website/lib/results.ts`)**:
   - Synchronized `release_sha256` with `manifest.json` (`85c6150b34...`, incorporating commit `fe69925` routing the fixed Azure judge through OpenRouter) while marking both the upstream release hash (`40107f2932...`) and the OpenRouter-judge release hash compatible on the Pareto frontier chart.
2. **Domain, Attribution & Privacy (`website/lib/site.ts`, `components/Analytics.tsx`, `Header.tsx`, `app/layout.tsx`)**:
   - Set canonical origin to `https://dolphinbench.pollenapp.ai`, repository link to `https://github.com/wayne-o/dolphinbench`, and contact to `wayne@pollenapp.ai`.
   - Disabled upstream's hardcoded Google Analytics property (`G-DS880BMQ34`).
   - Added clear Apache 2.0 upstream Mem0 credit + *"Hosted by Pollen"* back-link to `https://pollenapp.ai`.

---

## 5-Minute Turnkey Deployment Checklist

### 1. Push the Fork to `wayne-o/dolphinbench`

```bash
cd ~/github/dolphinbench
git push fork main
```

### 2. Import into Vercel (`Root Directory: website`)

1. In Vercel, click **Add New → Project** and import **`wayne-o/dolphinbench`**.
2. Set **Root Directory** to **`website`** (keep *"Include files outside the root directory in the Build Step"* **enabled**, which is Vercel's default — the build reads `../manifest.json`, `../tests/`, `../registry/`, `../harness/`, and `../graders/`).
   - *Plan note*: `website/vercel.json` configures `"maxDuration": 360` on `api/submission_validator.py` and a 1-minute recovery cron (`* * * * *`), which run natively on **Vercel Pro**. (If deploying on a Hobby account instead, lower `maxDuration` to `300` and change the cron schedule in `vercel.json` to `"0 3 * * *"`; uploads still validate immediately via `after(wakeValidator)` in `/api/submissions/upload`).

### 3. Attach Private Blob Storage & Postgres in Vercel

In the Vercel project's **Storage** tab:
1. **Blob**: Create and connect a **Private** Vercel Blob store (automatically injects `BLOB_READ_WRITE_TOKEN`).
2. **Postgres**: Connect a managed Postgres database (Neon / Supabase / Vercel Marketplace Postgres — automatically injects `DATABASE_URL`).

### 4. Configure Environment Variables

Add these environment variables in Vercel (**Production**):

| Variable | Value |
| --- | --- |
| `CRON_SECRET` | Output of `openssl rand -hex 32` (signs receipt tokens, browser cookies, and validator wakes) |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile site key for hostname `dolphinbench.pollenapp.ai` |
| `TURNSTILE_SECRET_KEY` | Matching Cloudflare Turnstile secret key |
| `DOLPHINBENCH_SUBMISSIONS_ENABLED` | `1` |

### 5. Initialize the Database & Create Your Admin Account

Run once locally against your production `DATABASE_URL`:

```bash
cd ~/github/dolphinbench/website
DATABASE_URL="postgres://..." npm run db:setup
DATABASE_URL="postgres://..." node scripts/accounts.mjs create wayne --role admin --label "Wayne Douglas"
```

*(Sign in at `https://dolphinbench.pollenapp.ai/login/` and moderate submissions at `/admin/`.)*

### 6. Point `dolphinbench.pollenapp.ai` in Cloudflare DNS

1. In Vercel **Project Settings → Domains**, add **`dolphinbench.pollenapp.ai`**.
2. In Cloudflare DNS for `pollenapp.ai`, add a **DNS-only** (grey-cloud) `CNAME` record:
   - **Name**: `dolphinbench`
   - **Target**: `cname.vercel-dns.com` (or the project-specific CNAME Vercel shows in the Domains tab)
   *(Keep Cloudflare proxy grey-clouded so direct 256 MiB client-to-Blob streaming and Vercel TLS renewal have zero proxy interference.)*
