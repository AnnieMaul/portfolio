# Creative Portfolio — Head of Creative

A clean, professional Next.js portfolio built for a Head of Creative at a SaaS cybersecurity company.

## Features

- **NDA-protected project cards** — sensitive project details are blurred; only outcomes and metrics are visible
- **Sharp, professional SaaS aesthetic** — light theme, editorial typography (Playfair Display + DM Sans), structured layout
- **5 pre-loaded case studies** — ready for you to customise with your real projects
- **Fully responsive** — works on all screen sizes
- **No login gate, no add-project UI** — clean, presenter-ready

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production

```bash
npm run build
npm start
```

## Customisation

### Update your projects

Edit `src/data/projects.ts` to add, remove, or update case studies.

Each project has:
- `title` — project name
- `category` — e.g. "Product Design", "Design System"
- `year` — e.g. "2024"
- `nda: true/false` — if true, the summary is blurred and an NDA notice is shown
- `summary` — full description (blurred if NDA)
- `outcome` — what shipped (shown for non-NDA projects)
- `metrics` — array of `{ value, label }` pairs — always visible
- `tags` — tool/skill tags
- `size` — `"wide"` (7 cols), `"narrow"` (5 cols), or `"standard"` (4 cols)

### Update your personal details

- **Nav name**: `src/components/Nav.tsx`
- **Hero headline & bio**: `src/components/Hero.tsx`
- **About bio and skills**: `src/components/About.tsx`
- **Contact links**: `src/components/Contact.tsx`
- **Email/LinkedIn/CV**: `src/components/Contact.tsx`
- **Page metadata**: `src/app/layout.tsx`

### Deploy

This project is ready to deploy to [Vercel](https://vercel.com) with zero configuration:

```bash
npx vercel
```

## Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Plain CSS (no Tailwind dependency)
- **Fonts**: Playfair Display + DM Sans (Google Fonts)
- **Deployment**: Vercel-ready
