import { resumes, boundaries, codeSamples, courses, earlierExperience, education, experience, websites, faq, projects, research, site, skills } from "../content/portfolio.ts";

export type Chunk = { id: string; title: string; url: string; text: string; tags: string[] };

// The curated knowledge base. Built only from verified site content, so the
// assistant can never know more than the public portfolio says.
export function buildKnowledge(): Chunk[] {
  const chunks: Chunk[] = [];

  chunks.push({
    id: "profile",
    title: "About Fatma",
    url: "/",
    tags: ["about", "who", "summary", "background", "introduction", "relocation", "us", "usa", "united", "states", "relocate", "location", "istanbul", "roles", "interests", "career", "looking", "open", "move"],
    text: `${site.name} is a software engineer based in ${site.location}. She builds desktop software and backend services in C# and .NET and works on distributed deep learning with PyTorch. She is open to relocating to the United States and is interested in these roles: ${site.targetRoles.join(", ")}. Contact: ${site.email}. GitHub: ${site.github}. LinkedIn: ${site.linkedin}.`,
  });

  chunks.push({
    id: "experience",
    title: "Professional experience at CTech",
    url: "/#experience",
    tags: ["experience", "work", "job", "employer", "ctech", "intern", "internship", "candidate", "engineer", "current", "csharp", "c#", ".net", "dotnet", "winforms", "devexpress", "zeromq", "protobuf", "desktop", "embedded", "years", "defense", "professional", "microservice", "microservices", "backend", "messaging", "distributed", "real-time", "realtime", "audio", "recording", "md5", "integrity", "file", "transfer", "inter-service", "performance", "services"],
    text: `${site.name} works at ${experience.company} (${experience.place}), a ${experience.context.toLowerCase()}. Roles: ${experience.roles
      .map((r) => `${r.title}${r.note ? ` (${r.note.toLowerCase()})` : ""}, ${r.period}`)
      .join("; ")}. Work across these roles: ${experience.highlights.join(" ")} ${experience.confidentiality}`,
  });

  chunks.push({
    id: "evidence-types",
    title: "How her experience is organised",
    url: "/#experience",
    tags: ["professional", "personal", "side", "project", "projects", "research", "transferable", "commercial", "industry", "paid", "client", "freelance", "academic", "fit", "qualified", "experience", "evidence"],
    text: `Fatma's evidence falls into four kinds, which should not be mixed up. (1) Confirmed professional experience: ${experience.roles.map((r) => `${r.title} at ${experience.company}, ${r.period}`).join("; ")}; and earlier internships: ${earlierExperience.map((e) => `${e.title} at ${e.company}, ${e.period}`).join("; ")}. (2) Client websites built for real businesses and launched: ${websites.map((w) => w.name).join(", ")} (FOMER is her own studio). (3) Personal projects she designed and built herself, not employment: ${projects.map((p) => p.name).join(", ")}. (4) Research: ${research.map((r) => `${r.name} (${r.kicker})`).join("; ")}. Skills shown only in personal projects or research are transferable skills, not professional experience. Total years of experience are not stated in the portfolio; only the dates above are.`,
  });

  chunks.push({
    id: "release-status",
    title: "Where each project stands",
    url: "/#projects",
    tags: ["status", "live", "launched", "production", "deployed", "staging", "released", "release", "app", "store", "ios", "android", "play", "playable", "browser", "users", "customers", "beta", "pilot", "available", "download"],
    text: `Exact status of each project (do not upgrade these): ${projects.map((p) => `${p.name}: ${p.status}.`).join(" ")} Client websites live on their own domains: ${websites.map((w) => w.host).join(", ")}. None of her apps is in the App Store or Google Play yet, and no user or customer numbers are claimed.`,
  });

  chunks.push({
    id: "earlier-experience",
    title: "Earlier internships",
    url: "/#experience",
    tags: ["internship", "internships", "intern", "cyber", "gear", "yildiz", "birlik", "web", "php", "earlier", "previous", "experience", "ai", "data", "science"],
    text: earlierExperience.map((e) => `${e.title} at ${e.company} (${e.place}), ${e.period}: ${e.detail}`).join(" "),
  });

  chunks.push({
    id: "websites",
    title: "Websites built for clients",
    url: "/#websites",
    tags: ["website", "websites", "client", "clients", "freelance", "web", "sezkar", "szg", "yildiz", "birlik", "fomer", "studio", "frontend", "next.js", "nextjs", "live"],
    text: "Live websites Fatma designed and built: " + websites.map((w) => `${w.name} (${w.host}; ${w.kind}): ${w.detail} Stack: ${w.stack}.`).join(" "),
  });

  chunks.push({
    id: "education",
    title: "Education",
    url: "/#education",
    tags: ["education", "degree", "university", "school", "graduate", "graduated", "bahcesehir", "bachelor", "bsc", "study", "certificate", "certificates", "certification", "coursera", "course", "courses", "project", "management"],
    text: `${education.degree}, ${education.school}, ${education.place}, graduated ${education.year}. ${education.detail} Course certificates: ${courses.map((c) => `${c.name} (${c.issuer}, ${c.date})`).join("; ")}.`,
  });

  chunks.push({
    id: "skills",
    title: "Technical skills",
    url: "/#skills",
    tags: ["skills", "stack", "languages", "technologies", "tools", "know", "python", "java", "typescript", "react", "flutter", "docker", "pytorch", "ai", "llm"],
    text: skills.map((s) => `${s.group}: ${s.items}.`).join(" "),
  });

  for (const p of projects) {
    chunks.push({
      id: p.slug,
      title: p.name,
      url: `/projects/${p.slug}`,
      tags: [p.slug, ...p.name.toLowerCase().split(/\W+/), ...p.kicker.toLowerCase().split(/\W+/), ...p.stack.map((s) => s.toLowerCase()), "project", "projects", "built"],
      text: `${p.name} (${p.kicker}). ${p.summary} Status: ${p.status}. Problem: ${p.problem} Contribution: ${p.contribution} Architecture: ${p.architecture.join(" ")} Outcome: ${p.outcome.join(" ")} Stack: ${p.stack.join(", ")}.${p.privacy ? ` ${p.privacy}` : ""}`,
    });
  }

  for (const r of research) {
    chunks.push({
      id: r.slug,
      title: r.name,
      url: `/research#${r.slug}`,
      tags: [r.slug, "research", "distributed", "gpu", "gpus", "ddp", "nccl", "pytorch", "continual", "learning", "forgetting", "cifar", "capstone", "graduation", "thesis", "paper", "publication", "hope", "tuna", "ml", "deep", "accuracy", "results"],
      text: `${r.name} (${r.kicker}). ${r.summary} ${r.points.join(" ")}`,
    });
  }

  chunks.push({
    id: "resumes",
    title: "Résumés",
    url: "/#resumes",
    tags: ["resume", "résumé", "cv", "download", "pdf", "versions", "backend", "applied", "ml"],
    text: `Fatma has three one-page résumé versions with the same facts and different emphasis: ${resumes.map((r) => `${r.label} (${r.href})`).join("; ")}. They can be downloaded from the contact section.`,
  });

  chunks.push({
    id: "fatma-ai",
    title: "Fatma AI (this assistant)",
    url: "/",
    tags: ["fatma", "ai", "assistant", "chatbot", "bot", "portfolio", "site", "website", "guardrails", "injection", "safety"],
    text: "Fatma AI, the assistant on this site, is a personal project Fatma built for her portfolio: a Next.js server-side route calls the Claude API and answers only from a curated knowledge base built from the site content, with same-origin checks, per-IP rate limits, input limits, prompt-injection detection, an output filter and an offline fallback, covered by automated tests. The portfolio site itself is built with Next.js, TypeScript and Tailwind CSS and deployed on Vercel.",
  });

  chunks.push({
    id: "code-samples",
    title: "Public code samples",
    url: "/#projects",
    tags: ["code", "sample", "github", "public", "zeromq", "transfer", "c"],
    text: codeSamples.map((c) => `${c.name}: ${c.detail} (${c.href})`).join(" "),
  });

  chunks.push({
    id: "boundaries",
    title: "What this portfolio does not cover",
    url: "/#contact",
    tags: ["visa", "sponsorship", "h1b", "h-1b", "authorization", "green", "card", "citizen", "salary", "compensation", "pay", "references", "availability", "start", "notice", "publications", "awards"],
    text: boundaries.join(" ") + ` Contact: ${site.email}. LinkedIn: ${site.linkedin}.`,
  });

  for (const f of faq) chunks.push({ id: f.id, title: f.title, url: f.url, tags: f.tags, text: f.answer });

  return chunks;
}

export const knowledge = buildKnowledge();

export function knowledgeAsText(): string {
  return knowledge.map((c) => `<entry id="${c.id}" page="${c.url}" title="${c.title}">\n${c.text}\n</entry>`).join("\n");
}

const STOP = new Set("the a an and or of to in on for is are was were what which who how does do did her she fatma about with has have tell me can you your any this that it at as by from be".split(" "));

function words(s: string): string[] {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .split(/[^a-z0-9#.+]+/)
    .filter((w) => w.length > 1 && !STOP.has(w));
}

// Small keyword retriever. Used for related links and for the offline fallback.
export function retrieve(query: string, k = 3): Chunk[] {
  const q = words(query);
  if (!q.length) return [];
  const scored = knowledge.map((c) => {
    const tagSet = new Set(c.tags.flatMap((t) => words(t)));
    const body = words(c.title + " " + c.text);
    let score = 0;
    for (const w of q) {
      if (tagSet.has(w)) score += 3;
      score += Math.min(body.filter((b) => b === w || (w.length > 4 && b.startsWith(w))).length, 3);
    }
    return { c, score };
  });
  const ranked = scored.filter((s) => s.score > 0).sort((a, b) => b.score - a.score);
  // Keep only results reasonably close to the best match, so links stay relevant.
  const floor = (ranked[0]?.score ?? 0) * 0.5;
  return ranked
    .filter((s) => s.score >= floor)
    .slice(0, k)
    .map((s) => s.c);
}

// Answer composed only from knowledge-base text, used when no model is available.
export function offlineAnswer(query: string): { answer: string; sources: { title: string; url: string }[] } {
  const hits = retrieve(query, 3);
  if (!hits.length) {
    return {
      answer: `I can answer questions about Fatma's experience, projects, research, skills, education and relocation plans. I don't have information on that topic. For anything else, please contact her at ${site.email}.`,
      sources: [{ title: "Contact", url: "/#contact" }],
    };
  }
  const first = hits.find((h) => h.id.startsWith("faq-")) ?? hits[0];
  const sentences = first.id.startsWith("faq-") ? first.text : first.text.split(/(?<=[.!?])\s+/).slice(0, 4).join(" ");
  const seen = new Set<string>();
  const sources = hits.filter((h) => !seen.has(h.url) && seen.add(h.url)).map((h) => ({ title: h.title, url: h.url }));
  return { answer: sentences, sources };
}
