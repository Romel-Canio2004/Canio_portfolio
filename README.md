# Romel B. Canio — Personal Portfolio

A modern, responsive portfolio website built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, React Icons, and Supabase.

## Features

- Responsive layout for desktop, tablet, and mobile
- Dark / light theme toggle with localStorage persistence
- Smooth Framer Motion section transitions and hover animations
- Sticky navbar with profile image and mobile menu
- Hero section with animated typing effect
- Skills progress bars with beginner-friendly badges
- Certificate cards that can be managed via Supabase
- GitHub project integration with dynamic repo fetching
- Experience timeline and contact form powered by Supabase
- Clean folder structure with reusable React components

## Project structure

- `src/components` — reusable page sections and UI components
- `src/context` — theme provider
- `src/hooks` — custom React hooks
- `src/services` — GitHub and Supabase integrations
- `src/types` — shared TypeScript interfaces
- `src/animations` — animation variants
- `src/utils` — helper utilities
- `src/assets` — SVG and static assets

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Add environment variables

Copy the example file:

```bash
cp .env.example .env
```

Then update `.env` with your values:

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
VITE_GITHUB_USERNAME=your-github-username
VITE_GITHUB_TOKEN=your-github-personal-access-token
```

### 3. Run locally

```bash
npm run dev
```

Open the local URL shown in the terminal.

## GitHub integration

1. Create a GitHub personal access token at https://github.com/settings/tokens
2. Use the token for read access to your public repositories
3. Set `VITE_GITHUB_USERNAME` and `VITE_GITHUB_TOKEN` in `.env`
4. The app fetches your latest public repos and displays them automatically

## Supabase setup

1. Create a Supabase project at https://app.supabase.com
2. Create these tables:
   - `certificates`
   - `experiences`
   - `contact_messages`
3. Add your Supabase project URL and anon key to `.env`
4. (Optional) Create a storage bucket named `certificate-images`

### Example table columns

- `certificates`
  - `id`
  - `title`
  - `description`
  - `date`
  - `link`
  - `imageUrl`

- `experiences`
  - `id`
  - `title`
  - `company`
  - `description`
  - `date`
  - `certificateUrl`

- `contact_messages`
  - `id`
  - `name`
  - `email`
  - `message`
  - `created_at`

## Deployment

### Vercel / Netlify

1. Push the project to GitHub
2. Create a new site in Vercel or Netlify
3. Connect to your repository
4. Set environment variables in the dashboard
5. Use these settings:

- Build command: `npm run build`
- Publish directory: `dist`

## Notes

- Replace `public/resume.pdf` with your real resume file
- The website uses placeholder data when Supabase or GitHub env vars are not configured
- This portfolio is designed to be beginner-friendly and easy to extend
