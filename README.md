# NKC Directory: a startup pitch directory

**Live site: https://nkc-directory.vercel.app**

A full-stack Next.js app where founders sign in with GitHub, post a pitch for their startup, and browse and search what other people have submitted. All the content is stored in Sanity, which also provides the admin studio.

![The directory: a grid of startup pitches, each with a category, a view count and a Details button](docs/screenshots/grid.png)

The pitches on the live site are demo content I wrote to show how the directory works. They aren't real businesses.

## Screenshots

Each pitch has its own page, with the pitch written in Markdown.

![A pitch page for a mobile cocktail bar, with headings and a bullet list rendered from Markdown](docs/screenshots/startup.png)

Search matches titles, categories and authors, and the query stays in the URL so results can be shared.

![Search results for "education"](docs/screenshots/search.png)

Author profiles list everything that person has pitched, and on a phone the cards stack into one column.

<p align="center">
  <img src="docs/screenshots/profile.png" alt="An author profile page" width="520">
  &nbsp;&nbsp;
  <img src="docs/screenshots/mobile.png" alt="The directory on a phone" width="220">
</p>

## Features

- **GitHub sign-in** using Auth.js (NextAuth v5). The first time someone signs in, an author profile is created for them in Sanity.
- **Pitch a startup.** A form takes a title, description, category, image URL and a pitch written in Markdown. It's validated with Zod, then saved through a Next.js server action.
- **Browse and search.** The home page lists every pitch and searches by title, category or author. The search query is kept in the URL.
- **Startup pages.** Each pitch has its own page showing the rendered Markdown, the author, and an "Editor picks" list taken from a Sanity playlist.
- **Live view counter.** It goes up by one each time a startup page is opened.
- **Author profiles.** Each one lists everything that author has pitched.
- **Sanity Studio** is built into the app at `/studio`, for managing startups, authors and playlists.

## Tech

- Next.js 15.5 (App Router, server actions, `after()`) and React 19
- TypeScript
- Sanity, using GROQ queries, live content and generated types
- Auth.js (NextAuth v5) with the GitHub provider
- Zod for form validation
- Tailwind CSS and shadcn/ui components (Radix)
- Markdown editing with `@uiw/react-md-editor`, rendered with `markdown-it`

## Project structure

```
app/(root)/            pages: home, startup/[id], startup/create, user/[id]
app/studio/            the built-in Sanity Studio
app/api/auth/          Auth.js route handlers
components/            StartupCard, StartupForm, SearchForm, View, Navbar …
lib/actions.ts         the server action that creates a pitch
lib/validation.ts      form validation
sanity/schemaTypes/    startup, author and playlist schemas
sanity/lib/            Sanity clients and GROQ queries
auth.ts                Auth.js config and sign-in callbacks
```

## Run it locally

You'll need a Sanity project and a GitHub OAuth app. Create a `.env.local` file containing:

```bash
NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-10-14
SANITY_WRITE_TOKEN=a-sanity-token-with-write-access

AUTH_SECRET=run "npx auth secret" to generate one
AUTH_GITHUB_ID=your-github-oauth-client-id
AUTH_GITHUB_SECRET=your-github-oauth-client-secret
```

Then run:

```bash
npm install
npm run dev
```

`npm run dev` first regenerates the Sanity types (`npm run typegen`), then starts the app at http://localhost:3000. The studio is at http://localhost:3000/studio.

## Notes

- I built this while working through a Next.js 15 course, fixing TypeScript errors along the way.
- It started on Next.js 15 canary builds and React 19 release candidates, as the course did. It now runs on stable Next.js 15.5 and React 19.1, which include the fix for the React Server Components vulnerability CVE-2025-66478.
- It's deployed on Vercel, because it needs a server for server actions, sign-in and the Sanity write token. GitHub Pages can't run it.
- The card descriptions used `break-all`, which split words in the middle ("Air bnbs"). They now wrap at whole words.
