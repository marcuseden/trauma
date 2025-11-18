# Trauma Help - Setup Guide

This guide will help you set up the database and deploy the application.

## Prerequisites

- Node.js 18+ installed
- A Supabase account (free tier works)
- A Vercel account (free tier works)
- OpenAI API key (optional, for AI agent features)
- ElevenLabs API key (optional, for voice features)

## Step 1: Supabase Database Setup

### 1.1 Create a Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Click "Start your project" and sign in
3. Click "New Project"
4. Fill in:
   - **Project name**: trauma-help (or your preferred name)
   - **Database password**: Create a strong password (save this!)
   - **Region**: Choose the closest region to your users
5. Click "Create new project"
6. Wait 2-3 minutes for the project to be created

### 1.2 Run Database Migrations

1. In your Supabase project dashboard, click on "SQL Editor" in the left sidebar
2. Click "New Query"
3. Copy and paste the contents of `supabase/migrations/001_initial_schema.sql`
4. Click "Run" or press Cmd+Enter
5. Repeat for `002_rls_policies.sql`
6. Repeat for `003_seed_exercises.sql`

### 1.3 Get Your Supabase Credentials

1. Go to "Project Settings" (gear icon in left sidebar)
2. Click on "API" in the settings menu
3. Copy these values:
   - **Project URL**: This is your `NEXT_PUBLIC_SUPABASE_URL`
   - **anon/public key**: This is your `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role key**: This is your `SUPABASE_SERVICE_ROLE_KEY` (keep this secret!)

### 1.4 Configure Authentication

1. Go to "Authentication" → "Providers" in your Supabase dashboard
2. Enable "Email" provider
3. Configure email settings:
   - Disable "Confirm email" if you want to test without email confirmation
   - Or configure SMTP settings for production

## Step 2: Local Development Setup

### 2.1 Install Dependencies

```bash
cd /Users/marlow/Documents/Cursor-projects/truma-help
npm install
```

### 2.2 Create Environment Variables

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your credentials:

```env
# Supabase (REQUIRED)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here

# OpenAI (optional - for AI agent features)
OPENAI_API_KEY=sk-your-openai-key-here

# ElevenLabs (optional - for voice features)
ELEVENLABS_API_KEY=your-elevenlabs-key-here
ELEVENLABS_VOICE_ID=your-voice-id-here

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 2.3 Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` to see your app!

## Step 3: Deploy to Vercel

### 3.1 Push to GitHub

Your code is already pushed to: `https://github.com/marcuseden/trauma.git`

### 3.2 Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New..." → "Project"
3. Import your GitHub repository: `marcuseden/trauma`
4. Configure your project:
   - **Framework Preset**: Next.js (should auto-detect)
   - **Root Directory**: `./`
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`

### 3.3 Add Environment Variables in Vercel

1. In the deployment configuration, scroll to "Environment Variables"
2. Add each variable from your `.env.local` file:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `OPENAI_API_KEY` (if using)
   - `ELEVENLABS_API_KEY` (if using)
   - `ELEVENLABS_VOICE_ID` (if using)
   - `NEXT_PUBLIC_APP_URL` (set to your Vercel domain, e.g., `https://your-app.vercel.app`)

3. Click "Deploy"

### 3.4 Configure Supabase Redirect URLs

After deployment, you need to configure authentication redirect URLs:

1. Go to your Supabase dashboard
2. Navigate to "Authentication" → "URL Configuration"
3. Add your Vercel deployment URL to:
   - **Site URL**: `https://your-app.vercel.app`
   - **Redirect URLs**: Add these:
     - `https://your-app.vercel.app/login`
     - `https://your-app.vercel.app/signup`
     - `https://your-app.vercel.app/onboarding`
     - `http://localhost:3000/*` (for local development)

## Step 4: Verify Everything Works

### 4.1 Test Authentication

1. Visit your deployed site
2. Click "Sign Up" and create an account
3. Complete the onboarding process
4. Verify you can access the dashboard

### 4.2 Test Database

1. Create a check-in
2. Start a session
3. View your history
4. Verify all data is being saved

### 4.3 Test AI Features (if configured)

1. Start a session
2. Send a message to the AI agent
3. Verify you receive responses

## Database Schema Overview

The application uses the following tables:

- **profiles**: User profiles and preferences
- **sessions**: Therapy/support sessions
- **messages**: Chat messages within sessions
- **check_ins**: Daily mood check-ins
- **exercises**: Grounding and breathing exercises
- **user_exercise_events**: Tracks user exercise completions

## Troubleshooting

### Authentication Not Working

- Check that redirect URLs are configured in Supabase
- Verify environment variables are set correctly
- Check browser console for errors

### Database Errors

- Verify migrations were run successfully
- Check that RLS policies are enabled
- Verify user has proper permissions

### Deployment Issues

- Check Vercel build logs for errors
- Verify all environment variables are set
- Ensure Node.js version is 18+

## Security Notes

- Never commit `.env.local` to Git (it's in `.gitignore`)
- Keep your `SUPABASE_SERVICE_ROLE_KEY` secret
- Keep your `OPENAI_API_KEY` secret
- Use environment variables in Vercel, not hardcoded values

## Optional: OpenAI API Key

To enable AI agent features, you need an OpenAI API key:

1. Go to [platform.openai.com](https://platform.openai.com)
2. Sign up or sign in
3. Go to API Keys section
4. Create a new secret key
5. Add it as `OPENAI_API_KEY` in your environment variables

## Optional: ElevenLabs API Key

To enable voice features:

1. Go to [elevenlabs.io](https://elevenlabs.io)
2. Sign up or sign in
3. Go to your profile settings
4. Copy your API key
5. Choose a voice and copy the voice ID
6. Add both to your environment variables

## Support

For issues or questions:
- Check the GitHub repository: https://github.com/marcuseden/trauma
- Review Supabase documentation: https://supabase.com/docs
- Review Next.js documentation: https://nextjs.org/docs

