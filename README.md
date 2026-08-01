# Mehdi Shakeri Personal Website

Starter architecture: Next.js App Router + TypeScript + Sanity CMS + Vercel.

## 1. Requirements
- Node.js 22.12+
- GitHub account
- Sanity account
- Vercel account

## 2. Install
```bash
npm install
```

## 3. Create Sanity project
```bash
npx sanity@latest init
```
Copy the project ID into `.env.local` based on `.env.example`.

## 4. Run
```bash
npm run dev
```
Website: http://localhost:3000
CMS: http://localhost:3000/studio

## 5. Deploy
Push the repository to GitHub, import it into Vercel, and add the same environment variables.

## Current content models
- Projects
- Publications

## Next models
- Teaching
- Awards
- Experience
- Testimonials
- Site settings / homepage
