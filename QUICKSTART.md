# Quick Start Guide

## 🚀 30-Second Setup

### 1. Supabase Database (5 minutes)

```bash
# 1. Create project at supabase.com
# 2. Go to SQL Editor
# 3. Run these 3 files in order:
#    - supabase/migrations/001_initial_schema.sql
#    - supabase/migrations/002_rls_policies.sql
#    - supabase/migrations/003_seed_exercises.sql
# 4. Get credentials from Project Settings → API
```

### 2. Environment Variables

Create `.env.local` with:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxx...
SUPABASE_SERVICE_ROLE_KEY=eyJxxx...
OPENAI_API_KEY=sk-xxx... # Optional
ELEVENLABS_API_KEY=xxx... # Optional
ELEVENLABS_VOICE_ID=xxx... # Optional
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Deploy to Vercel (2 minutes)

```bash
# 1. Go to vercel.com
# 2. Import: github.com/marcuseden/trauma
# 3. Add all environment variables from above
# 4. Deploy!
# 5. Add Vercel URL to Supabase → Authentication → URL Configuration
```

## ✅ That's it!

Your app is now live. Full details in [SETUP.md](./SETUP.md)

## Required Services

- ✅ **Supabase** (free tier) - Database & Auth
- ✅ **Vercel** (free tier) - Hosting
- ⚪ **OpenAI** (optional) - AI agent ($0.002/1K tokens)
- ⚪ **ElevenLabs** (optional) - Voice features ($5/month)

