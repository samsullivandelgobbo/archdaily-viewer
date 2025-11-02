# ArchDaily Viewer

A modern web application that parses ArchDaily project pages and renders them in a clean, readable format with MDX.

![Next.js](https://img.shields.io/badge/Next.js-16.0-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8)

## Features

- 🎨 **Clean UI** - Beautiful, responsive interface built with Tailwind CSS
- ⚡ **Fast Parsing** - Server-side HTML parsing using Cheerio
- 📝 **MDX Rendering** - Rich markdown rendering with react-markdown
- 🖼️ **Image Gallery** - Automatic extraction of high-resolution images
- 📊 **Project Stats** - Visual summary of project metadata
- 🔍 **Metadata Extraction** - Architects, location, photographs, and more
- 🚀 **Vercel Ready** - Optimized for deployment on Vercel

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Parsing**: Cheerio
- **Markdown**: react-markdown + remark-gfm
- **Deployment**: Vercel

## Getting Started

### Installation

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### As a Web App

1. Visit the homepage
2. Paste any ArchDaily project URL
3. Click "View Project" to get a shareable page

### Direct Project Links

Each parsed project gets its own URL:
- Format: `/project/[project-id]`
- Example: `/project/1034365`

### Sharing

Every project page includes:
- ✅ OpenGraph metadata for rich social previews
- ✅ Optimized images automatically upgraded to high-res
- ✅ Clean, shareable URLs
- ✅ Cached for 7 days with automatic revalidation

## Project Structure

```
archdaily-viewer/
├── app/
│   ├── project/[id]/
│   │   ├── page.tsx              # Dynamic project page (SSG)
│   │   ├── loading.tsx           # Loading state
│   │   └── not-found.tsx         # 404 page
│   ├── api/parse/route.ts        # Legacy API endpoint
│   ├── layout.tsx                # Root layout with metadata
│   └── page.tsx                  # Hero homepage
├── components/
│   ├── MarkdownRenderer.tsx      # Markdown rendering
│   ├── MDXComponents.tsx         # Custom MDX components
│   ├── ProjectHeader.tsx         # Project page header
│   └── ProjectStats.tsx          # Project statistics
├── lib/
│   ├── parser.ts                 # Core HTML parsing logic
│   └── archdaily.ts              # ArchDaily utilities
└── vercel.json                   # Vercel configuration
```

## Key Features

### Server-Side Generation

- Projects are statically generated at build time when possible
- Cached for 7 days with ISR (Incremental Static Regeneration)
- Fast page loads with optimized images

### SEO & Social Sharing

- Dynamic OpenGraph metadata per project
- Twitter Card support
- Proper structured data
- Optimized meta descriptions

### Caching Strategy

```typescript
export const revalidate = 604800; // 7 days
export const dynamic = 'force-static';
```

## Deployment

Deploy to Vercel with one click or use the Vercel CLI:

```bash
npm i -g vercel
vercel
```

## Development

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run linter
```

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
