# Next.js Full-Stack Template

A production-ready full-stack application built with Next.js 15, Supabase, and shadcn/ui.

## Features

- ⚡ Next.js 15 with App Router
- 🔐 Supabase Authentication
- 💳 Stripe Billing Integration
- 🎨 shadcn/ui Components
- 🗄️ PostgreSQL with RLS
- 🔧 MCP Tools for AI Agents
- 📱 Responsive Design
- 🌙 Dark Mode
- 🚀 Vercel Deployment Ready

## Project Structure

- `app/` - Next.js App Router (pages and API routes)
- `components/` - React components
- `lib/` - Utilities and helpers
- `hooks/` - Custom React hooks
- `supabase/` - Database migrations

## Getting Started

```bash
npm install
npm run dev
```

Visit http://localhost:3000

## Environment Variables

The template boots without environment variables so you can explore the UI immediately. When you are ready to connect Supabase and Stripe, visit `/install` to run the one-time wizard. It writes the values to `.env.local` and `.env`, updates `process.env`, and then redirects you away so the wizard stays admin-only.

Prefer manual setup? Copy `.env.example` to `.env.local` and fill in the credentials yourself.

## Deployment

Deploy to Vercel with one click. Environment variables are managed in Vercel dashboard.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [shadcn/ui](https://ui.shadcn.com)
