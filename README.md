# English AI Chat

A production-ready SaaS platform for practicing English with an AI tutor.
Built with Next.js 15, TypeScript, Tailwind CSS, and Supabase.

---

## Features

- 🔐 Auth: Register, login, password recovery, email confirmation
- 💬 AI Chat: Instant corrections, explanations in Spanish, conversation flow
- 🗂 Persistent history: All conversations saved per user
- 🛡 Security: Row Level Security in Supabase
- 🤖 Dual mode: Demo mode (no API key needed) + GPT-4o mini
- 📱 Responsive: Mobile, tablet, desktop

---

## Deploy in 3 steps

### 1. Supabase Setup

1. Go to [supabase.com](https://supabase.com) and create a **new project**
2. Go to **SQL Editor** and run the entire `supabase-schema.sql` file
3. In **Authentication → Settings**:
   - Set **Site URL** to your production URL (e.g. `https://your-app.vercel.app`)
   - Add `http://localhost:3000` to **Redirect URLs** (for local dev)
4. Copy from **Project Settings → API**:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon/public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY`

### 2. Vercel Deploy

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project** → import your repo
3. Add the following **Environment Variables**:

```
NEXT_PUBLIC_SUPABASE_URL      = https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY = eyJ...
SUPABASE_SERVICE_ROLE_KEY     = eyJ...
OPENAI_API_KEY                = sk-... (optional)
NEXT_PUBLIC_APP_URL           = https://your-app.vercel.app
```

4. Click **Deploy**. Done.

### 3. After Deploy

- Go back to Supabase **Authentication → Settings**
- Update **Site URL** and **Redirect URLs** to your Vercel URL
- Test registration → confirm email → login → chat

---

## Local Development

```bash
# 1. Clone and install
git clone https://github.com/yourusername/english-ai-chat.git
cd english-ai-chat
npm install

# 2. Set up env
cp .env.example .env.local
# Edit .env.local with your Supabase keys

# 3. Run
npm run dev
# → http://localhost:3000
```

---

## GitHub Setup

```bash
git init
git add .
git commit -m "Initial commit — English AI Chat"
git branch -M main
git remote add origin https://github.com/yourusername/english-ai-chat.git
git push -u origin main
```

---

## Demo Mode

If `OPENAI_API_KEY` is empty or not set, the app uses a built-in demo tutor that:
- Detects common grammar mistakes (past continuous, wrong auxiliary verbs, double negatives)
- Returns corrections and Spanish explanations
- Keeps conversation going

This is perfect for testing without incurring API costs.

---

## Project Structure

```
src/
├── app/
│   ├── page.tsx                  # Landing page
│   ├── layout.tsx                # Root layout
│   ├── globals.css               # Global styles
│   ├── auth/
│   │   ├── layout.tsx            # Auth layout
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   ├── forgot-password/page.tsx
│   │   └── callback/route.ts     # Email confirmation handler
│   ├── dashboard/
│   │   ├── layout.tsx            # Protected layout
│   │   ├── page.tsx              # Empty state
│   │   └── chat/[id]/page.tsx    # Chat view
│   └── api/
│       ├── conversations/route.ts
│       ├── conversations/[id]/route.ts
│       └── messages/route.ts
├── components/
│   ├── dashboard/DashboardClient.tsx  # Sidebar + layout
│   └── chat/ChatWindow.tsx           # Main chat UI
├── lib/
│   ├── supabase/client.ts
│   ├── supabase/server.ts
│   ├── supabase/middleware.ts
│   ├── tutor.ts                  # Demo + OpenAI logic
│   └── utils.ts
├── types/index.ts
└── middleware.ts                 # Route protection
```

---

## Tech Stack

| Layer | Tech |
|-------|------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Database | Supabase (PostgreSQL + Auth) |
| AI | OpenAI GPT-4o mini |
| Deployment | Vercel |
