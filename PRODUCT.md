# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- **Primary:** Recruiters and hiring managers evaluating candidates for **Junior Full Stack / Backend Developer** roles.
- **Secondary:** Prospective freelance clients (schools, local institutions, small businesses/UMKM) looking for custom web systems.

## Product Purpose
A bilingual (`EN` / `ID`) personal portfolio showcasing Ahmad Muqtafi's shipped production systems, engineering experience, technical stack, education, and honors. Primary success metric is guiding recruiters cleanly to his **CV** and **LinkedIn** profile to support full-time job applications (with direct email/WhatsApp and live project links as supporting paths).

## Positioning
Hands-on, real-world delivery across schools, government institutions, SMEs, and a national startup bootcamp — backed by concrete engineering artifacts rather than tutorial demos: 128 PHPUnit test files on SIAKAD MATA, HMAC-SHA256 signed QR gate cards, `lockForUpdate()` double-booking prevention, ESP32 + GM65 IoT hardware integration, and **1st Place at Anugerah Inovasi Daerah (AID) Kabupaten Sumenep 2025** (DiGaji).

## Operating Context
- Visitors typically skim on desktop or mobile during recruiter screening and click through to CV PDF, LinkedIn, or live deployed systems.
- Available in both English (`EN`) and Bahasa Indonesia (`ID`) with persisted client preference (`localStorage`).
- Contact channels: Email (`ahmadmuqtafi091@gmail.com`), WhatsApp (`+62 852-3415-8833`), LinkedIn (`linkedin.com/in/ahmad-muqtafi-410bb830a`).

## Capabilities and Constraints
- **Stack:** Next.js App Router (TypeScript) + Tailwind CSS v4 (existing codebase).
- **Private source folder:** `/cv-gw` is strictly read-only reference data and must remain ignored in `.gitignore` — never copy or expose its raw files into `public/` or git history.
- **Bilingual parity:** All UI copy, metadata, projects, experience entries, education, and notices must remain synchronized in both `en` and `id` inside `src/data/portfolio.ts`.
- **Direct external project links:** Several projects are live online; until the owner supplies final URLs, `liveUrl` / `repoUrl` remain explicit placeholders without fake URLs or dead 404s.
- **Pending/undecided facts:**
  - Final public live/repo URLs for the 6 featured projects.
  - Real project screenshots (`public/projects/`).
  - Public GitHub profile URL (`PROFILE_LINKS.githubUrl`).
  - Publicly hosted CV PDF files (`PROFILE_LINKS.cvPdfUrl.en` / `.id`).

## Brand Commitments
- **Name / Identity:** Ahmad Muqtafi (`muqtafi.`), Full Stack & Mobile Developer, based in Sumenep, East Java, Indonesia (`7.0083° S, 113.8576° E`).
- **Binding user constraints:**
  - Must feel distinctly original and professional (never a lookalike of `madacoda.dev`).
  - Sky blue (`biru langit`) is the preferred signature color direction.
  - No boxed SVG/monogram icon logo in the navbar (pure typographic wordmark preferred).
- **Tone & voice:** Grounded, direct, engineering-led, honest about metrics and scope.

## Evidence on Hand
- **Source CV files (read-only, git-ignored):** `cv-gw/AhmadMuqtafi_CV_ENG.tex`, `cv-gw/AhmadMuqtafi_CV_ID.tex`.
- **Structured app data:** `src/data/portfolio.ts` covering:
  - 6 featured systems: SIAKAD MATA, UKA Gallery, SIPEKA IoT, DiGaji ASN, EcoSort AI, Inscore MVP.
  - 6 experience entries: Madrasah Aliyah Tahfidz Annuqayah, UKA MUA, SDN Tlontoraja 6, MAS Nasy'atul Muta'allimin, BRIDA Kabupaten Sumenep, UNIBA Madura (Lab Assistant).
  - Education: Bachelor of Informatics (`S.Kom.`), Universitas KH. Bahaudin Mudhary Madura (graduated Dec 11, 2026); HIMATIF Academic Division Coordinator; Turbo Community member/contributor.
  - Honors & certification: 1st Place AID Kabupaten Sumenep 2025 (DiGaji); Multi-Platform App Developer, BEKUP Create 2025 (Top 100 nationally).
- **Absences not to fabricate:** Live project URLs, real screenshots, GitHub URL, public CV PDF downloads, client testimonials, or usage traffic numbers not present in the CV.

## Product Principles
1. **Recruiter scannability first:** Surface role fit, concrete engineering numbers, CV, and LinkedIn without friction.
2. **Real evidence over hype:** Every claim traces directly to verifiable CV facts; never invent metrics, testimonials, or links.
3. **Distinct personal identity:** Original presentation anchored in the owner's craft and preferences rather than cloning a reference site.
4. **Honest placeholders:** Unsupplied links, PDFs, and screenshots clearly stay as clean placeholders until provided.

## Accessibility & Inclusion
- Bilingual support (`EN` / `ID`) with synchronized `<html lang>`.
- Keyboard-accessible controls, `aria-hidden`/`inert` on closed mobile drawers, semantic headings, and readable contrast across all tonal surfaces.
