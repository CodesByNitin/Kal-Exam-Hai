# Kal Exam Hai

> **Kal exam hai. Let's lock in.**  
> One-night exam survival desk for **MDU Rohtak & affiliated college** B.Tech CSE 5th Semester (G-Scheme) students.

Built with Next.js 15 (static export), Tailwind CSS, and a Bring-Your-Own-Key (**BYOK**) Gemini AI Study Tutor — zero backend server, zero login, and fast enough for 2 AM hostel Wi-Fi.

---

## Features

- **Exam Doomsday Clock** — Live `DAYS : HRS : MIN : SEC` countdown timer targeting your next upcoming exam in IST (`09:30 AM`), rolling through all 6 exams automatically.
- **Full MDU Dec-2026 Datesheet (`/datesheet`)** — Complete 110-paper theory datesheet extracted from the official 2-page PDF, with:
  - Compact **Doomsday Schedule** strip + detailed **My 6 Subjects** cards (`SE`, `MP`, `FLA`, `CN`, `DAA`, `Java`) with gap days & live countdown
  - Filter by **All Exams (110)**, **My 6 Subjects (6)**, **CSE / AI / IT**, or specific exam date
  - Instant search, **CSV export** (My 6 or full table), **Print** view, and official MDU instructions
- **Software Engineering Vault (`/subjects/software-engineering`)** — Pilot 7-in-1 subject hub containing:
  - **Syllabus & Exam Pattern** with interactive Unit I–IV **Aura Check / Cooked Meter** progress tracker (`localStorage`)
  - **Pass-or-Cry Mode** toggle filtering down to high-weightage (`Tuff Weightage` / `Lowkey Guaranteed`) topics
  - Slots for **PYQs**, **RG Solved (copyright-safe)**, **Digital Notes**, **Handwritten Notes** (with **2 AM Eye-Saver** PDF invert), **Teacher Resources**, and **YouTube One-Shots** (`youtube-nocookie.com`)
  - Built-in quick revision sheets for Units I–IV and COCOMO / Function Point formulas
- **BYOK Gemini Study Tutor** — Docked right-hand desktop sidebar, mobile slide-over drawer, and full-screen `/ai-tutor`:
  - Uses the official `@google/genai` SDK (`interactions.create` with streaming)
  - Choose between `gemini-helium`, `gemini-3.5-flash-lite`, and `gemini-3.1-flash-lite`
  - API key stays strictly inside your browser (`sessionStorage` by default, optional `localStorage` toggle)
  - Supports **PDF & photo uploads** (≤ 8 MB) and **Mermaid diagram rendering**
- **Light & Dark Mode** — Crisp editorial neo-brutalist theme with 2px ink borders and hard offset shadows (`Fraunces` + `Inter` + `IBM Plex Mono`).
- **Easter Egg** — Click the **Kal Exam Hai** logo in the navbar or footer for instant exam motivation audio.

---

## Dec-2026 Exam Schedule (B.Tech CSE 5th Sem)

| Date | Syll. Code | Subject | P. Code | Time |
| :--- | :--- | :--- | :---: | :--- |
| **01.01.2027** | `PEC-CSE-311-G` | Software Engineering *(Vault Live)* | `3232` | 09:30 AM – 12:30 PM |
| **05.01.2027** | `ESC-CSE-301-G` | Microprocessor (MP) | `3227` | 09:30 AM – 12:30 PM |
| **08.01.2027** | `PCC-CSE-305-G` | Formal Languages & Automata (FLA) | `3229` | 09:30 AM – 12:30 PM |
| **11.01.2027** | `PCC-CSE-303-G` | Computer Networks (CN) | `3228` | 09:30 AM – 12:30 PM |
| **15.01.2027** | `PCC-CSE-307-G` | Design & Analysis of Algorithms (DAA) | `3230` | 09:30 AM – 12:30 PM |
| **18.01.2027** | `PCC-CSE-309-G` | Programming in Java | `3231` | 09:30 AM – 12:30 PM |

---

## Tech Stack

- **Framework:** Next.js 15 (App Router, `output: "export"`) + React 19 + TypeScript
- **Styling:** Tailwind CSS v3 + Lucide React
- **AI SDK:** `@google/genai` (client-side BYOK streaming + multimodal)
- **Markdown & Diagrams:** `react-markdown`, `remark-gfm`, `mermaid`

---

## Run Locally

```bash
git clone https://github.com/CodesByNitin/Kal-Exam-Hai.git
cd Kal-Exam-Hai
npm install
npm run dev
```

*(On Windows PowerShell if `npm.ps1` is blocked by execution policy, use `npm.cmd install` and `npm.cmd run dev`.)*

Open `http://localhost:3000`.

### Build Static Export

```bash
npm run build
```

Exports static HTML/CSS/JS to `out/`, ready for **Vercel**, **Cloudflare Pages**, or any static host.

---

## Adding Real Study Material

See [`src/data/software-engineering/README-ADD-RESOURCES.md`](src/data/software-engineering/README-ADD-RESOURCES.md):

1. Drop compressed PDFs into `public/files/se/` (or host large files on Cloudflare R2).
2. Update `fileUrl`, `sizeLabel`, and set `"isPlaceholder": false` in `src/data/software-engineering/resources.json`.
3. Paste verified YouTube video IDs into `src/data/software-engineering/videos.json`.
4. To add another subject (MP, FLA, CN, DAA, Java), copy the `src/data/software-engineering/` folder, update `src/data/subjects.ts`, and register it in `src/data/index.ts`.

---

## Contact

- **GitHub:** [@CodesByNitin](https://github.com/CodesByNitin)
- **Instagram:** [@nitin_xd](https://instagram.com/nitin_xd)
- **Email:** [nitinpatel.codes@gmail.com](mailto:nitinpatel.codes@gmail.com)

---

## Disclaimer

We do **not** own any of the shared study resources (syllabus PDFs, PYQs, notes, teacher slides, videos, or external links). This project simply organizes publicly available and student-contributed materials for educational and exam-revision purposes only. All rights, trademarks, and copyrights belong to their respective owners, publishers, faculty, and universities. **Kal Exam Hai** is an independent student project and is **not** officially affiliated with Maharshi Dayanand University (MDU), Rohtak.

If you are a rightful owner and want credit updated or any resource removed immediately, please reach out via email, Instagram, or GitHub above.
