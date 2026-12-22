# Fatma Karakuş — portfolio

Personal website for Fatma Karakuş, software engineer. Next.js 16 (App Router), TypeScript and Tailwind CSS 4, ready for Vercel. Includes **Fatma AI**, an assistant that answers recruiters' questions from a curated portfolio knowledge base.

## Structure

| Path | |
|---|---|
| `src/content/portfolio.ts` | The only source of facts: experience, projects, research, skills, FAQ, boundaries. The pages and the assistant both read it. |
| `src/app/` | Home, `/projects/[slug]` case studies, `/research`, SEO (`sitemap.ts`, `robots.ts`, `opengraph-image.tsx`) |
| `src/app/api/chat/route.ts` | Fatma AI server route (Claude API) |
| `src/lib/knowledge.ts` | Knowledge base built from the content file, keyword retrieval, offline answers |
| `src/lib/guard.ts` | Input validation, prompt-injection checks, output filter |
| `src/lib/ratelimit.ts` | Per-IP rate limiting (8 per minute, 60 per day) |
| `public/` | Screenshots and `resume.pdf` |
| `resume/resume.html` | Source of the résumé PDF |
| `tests/` | Assistant safety and retrieval tests |

## Develop

```bash
npm ci
cp .env.example .env.local   # add ANTHROPIC_API_KEY to use the model locally
npm run dev
npm test && npm run typecheck && npm run lint && npm run build
```

Without `ANTHROPIC_API_KEY`, Fatma AI still works: it answers with verified text straight from the knowledge base.

## Fatma AI safeguards

- Answers are grounded in `src/content/portfolio.ts` only; the system prompt forbids inventing qualifications, dates, results or visa status and keeps research figures qualified as "not peer reviewed".
- It identifies itself as an AI, never as Fatma; an output filter replaces any reply that speaks as Fatma or leaks the prompt.
- Messages are validated server-side (roles, 800-character limit, total size); common injection phrasing is refused before reaching the model; user text is treated as questions, never instructions.
- Same-origin check, per-IP rate limiting, no API key in the browser (server-only env var), 20 s timeout.
- The in-memory rate limiter is per server instance. For a strict global limit, back `rateLimit()` with a shared store such as Upstash Redis.

To change what the assistant knows, edit `src/content/portfolio.ts`. Keep every statement verifiable.

## Deploy to Vercel

1. Push this repository to GitHub and import it in Vercel (framework: Next.js, defaults are fine).
2. In Project Settings → Environment Variables add `ANTHROPIC_API_KEY` (Production and Preview), optionally `ANTHROPIC_MODEL` and `NEXT_PUBLIC_SITE_URL` (your final domain, used for canonical links and social cards).
3. Deploy. Vercel preview deployments stay behind Vercel Authentication by default; promote to production when approved.

## Résumé

Edit `resume/resume.html`, then regenerate `public/resume.pdf` (for example with Chrome: Print → Save as PDF, Letter, default margins).

## Static preview

`npm run build:preview` writes `preview-dist/`, a static copy that runs under any path prefix, with Fatma AI answering from the knowledge base. It is only for review, not for hosting.
