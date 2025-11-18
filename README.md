# Trauma Companion

A production-grade, mobile-first trauma-informed self-support tool built with Next.js, Supabase, and ElevenLabs AI.

## Overview

Trauma Companion is an educational and supportive web application that provides:
- Trauma-informed conversational support via ElevenLabs AI
- Grounding techniques and psychoeducation exercises
- Session tracking with distress level monitoring
- Daily mood check-ins
- Complete privacy with row-level security

**⚠️ Important**: This app is NOT a replacement for professional therapy or medical care. It is designed as an educational support tool.

## Tech Stack

- **Frontend**: Next.js 16 (App Router), TypeScript, React
- **UI**: Tailwind CSS, shadcn/ui components
- **Backend**: Next.js API Routes
- **Database**: Supabase (PostgreSQL)
- **Auth**: Supabase Auth
- **AI**: ElevenLabs Agent API
- **Deployment**: Vercel

## Features

### 1. Authentication & Onboarding
- Email/password authentication via Supabase
- Multi-step onboarding with explicit consent
- Goal setting and support network assessment

### 2. Session Management
- Real-time chat with AI companion
- Pre/post session distress tracking (0-10 scale)
- Automatic session summaries
- Crisis detection with emergency resource recommendations

### 3. Check-Ins
- Quick mood tracking
- Emotion logging
- Optional notes
- 30-day history view

### 4. Exercises (Coming Soon)
- Grounding techniques (5-4-3-2-1)
- Breathing exercises (box breathing)
- Body scan meditations
- Psychoeducation content

### 5. History & Progress
- View past sessions
- Track mood trends
- Review check-in history

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Supabase account
- ElevenLabs API account

### 1. Clone and Install

```bash
npm install
```

### 2. Set Up Supabase

1. Create a new Supabase project at [supabase.com](https://supabase.com)
2. Run the migrations in the Supabase SQL Editor:
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/migrations/002_rls_policies.sql`
   - `supabase/migrations/003_seed_exercises.sql`
3. Get your project URL and keys from Settings → API

### 3. Set Up ElevenLabs

1. Create an account at [elevenlabs.io](https://elevenlabs.io)
2. Create a new Conversational AI Agent
3. Copy your API key and Agent ID

### 4. Configure Environment Variables

Create a `.env.local` file:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# ElevenLabs
ELEVENLABS_API_KEY=your_elevenlabs_api_key
ELEVENLABS_AGENT_ID=your_elevenlabs_agent_id

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Database Schema

### Tables

- **profiles** - User profiles with therapist status and goals
- **sessions** - Conversation sessions with distress tracking
- **messages** - Individual messages within sessions
- **check_ins** - Daily mood and emotion check-ins
- **exercises** - Available grounding/breathing exercises
- **user_exercise_events** - User exercise completion tracking

All tables have Row-Level Security (RLS) enabled.

### Key Features

- Automatic profile creation on user signup
- Foreign key constraints for data integrity
- Indexes for optimized queries
- Timestamps for all records

## Security

### Row-Level Security (RLS)

All tables have RLS policies ensuring users can only access their own data:

- Users can view/update only their own profile
- Sessions, messages, and check-ins are scoped to user_id
- Exercises are read-only for all authenticated users

### Authentication

- Supabase Auth with email/password
- Server-side session management
- Protected routes via middleware
- No service role key exposed to client

### Data Privacy

- Session summaries are high-level (no detailed trauma content)
- Messages stored for continuity but can be deleted
- User controls their own data

## Crisis Detection

The app includes crisis keyword detection for:
- Self-harm mentions
- Suicidal ideation
- Extreme distress

When detected:
1. AI provides immediate grounding support
2. Recommends professional help
3. Displays crisis helpline numbers
4. Session marked with `is_crisis` flag

**Crisis Resources:**
- National Suicide Prevention Lifeline: 988 (US)
- Crisis Text Line: Text HOME to 741741

## ElevenLabs Integration

The app uses ElevenLabs Agent API for conversational support with:

- Trauma-informed system prompt
- Context from recent sessions and check-ins
- Safety-first approach
- Warm, compassionate tone

### Current Implementation

The `lib/elevenlabs.ts` file includes:
- Context building from user history
- Crisis detection logic
- System prompt with trauma-informed principles
- Mock response generator (replace with actual API calls)

### Production Integration

To integrate the actual ElevenLabs API, update `callElevenLabsAgent` in `lib/elevenlabs.ts`:

```typescript
const response = await fetch(`https://api.elevenlabs.io/v1/agents/${agentId}/conversation`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'xi-api-key': apiKey,
  },
  body: JSON.stringify({
    text: userMessage,
    system_prompt: TRAUMA_INFORMED_SYSTEM_PROMPT,
    context: context,
  }),
})
```

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy

### Environment Variables in Production

Make sure to add all environment variables from `.env.local` to your Vercel project settings.

### Post-Deployment

1. Update `NEXT_PUBLIC_APP_URL` to your production URL
2. Update Supabase Auth redirect URLs
3. Test authentication flow
4. Monitor error logs

## Development

### Project Structure

```
app/
├── api/              # API routes
├── login/            # Auth pages
├── signup/
├── onboarding/       # Onboarding flow
├── session/          # Session UI
├── history/          # History view
└── check-in/         # Check-in form

components/
├── auth/             # Auth forms
├── home/             # Home screen
├── session/          # Session chat UI
├── history/          # History components
├── layout/           # Shared layout
└── ui/               # shadcn/ui components

lib/
├── supabase/         # Supabase clients
├── types/            # TypeScript types
├── elevenlabs.ts     # ElevenLabs integration
└── utils.ts          # Utility functions

supabase/
└── migrations/       # SQL migrations
```

### Code Quality

- Strict TypeScript throughout
- ESLint configured
- React Server Components where appropriate
- Client Components for interactivity

### Testing (TODO)

Add tests for:
- API routes (session creation, message logging)
- Crisis detection logic
- Context building
- Authentication flows

## Roadmap

- [ ] Complete ElevenLabs API integration
- [ ] Add voice input/output
- [ ] Exercise library with audio guides
- [ ] Progress charts and analytics
- [ ] Export/backup data
- [ ] Multi-language support
- [ ] Progressive Web App (PWA)
- [ ] Therapist portal (with consent)

## Contributing

This is a sensitive application dealing with mental health. Contributions should:

1. Maintain trauma-informed principles
2. Prioritize user safety
3. Respect privacy and data security
4. Follow accessibility best practices
5. Include appropriate warnings and disclaimers

## License

MIT License - See LICENSE file

## Disclaimer

This application is provided for educational and supportive purposes only. It is NOT a substitute for professional mental health care, therapy, or medical treatment. If you are experiencing a mental health crisis, please contact emergency services or a crisis helpline immediately.

**Crisis Resources:**
- US: National Suicide Prevention Lifeline - 988
- US: Crisis Text Line - Text HOME to 741741
- International: Find resources at https://findahelpline.com

## Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

Built with care for those on their healing journey. 💚
