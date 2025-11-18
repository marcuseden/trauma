export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          has_therapist: boolean | null
          goals: string[] | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          has_therapist?: boolean | null
          goals?: string[] | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          has_therapist?: boolean | null
          goals?: string[] | null
          created_at?: string
          updated_at?: string
        }
      }
      sessions: {
        Row: {
          id: string
          user_id: string
          started_at: string
          ended_at: string | null
          summary: string | null
          distress_before: number | null
          distress_after: number | null
          created_at: string
          is_crisis: boolean
        }
        Insert: {
          id?: string
          user_id: string
          started_at?: string
          ended_at?: string | null
          summary?: string | null
          distress_before?: number | null
          distress_after?: number | null
          created_at?: string
          is_crisis?: boolean
        }
        Update: {
          id?: string
          user_id?: string
          started_at?: string
          ended_at?: string | null
          summary?: string | null
          distress_before?: number | null
          distress_after?: number | null
          created_at?: string
          is_crisis?: boolean
        }
      }
      messages: {
        Row: {
          id: string
          session_id: string
          sender: 'user' | 'agent'
          content: string
          created_at: string
        }
        Insert: {
          id?: string
          session_id: string
          sender: 'user' | 'agent'
          content: string
          created_at?: string
        }
        Update: {
          id?: string
          session_id?: string
          sender?: 'user' | 'agent'
          content?: string
          created_at?: string
        }
      }
      check_ins: {
        Row: {
          id: string
          user_id: string
          mood_score: number
          emotions: string[] | null
          notes: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          mood_score: number
          emotions?: string[] | null
          notes?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          mood_score?: number
          emotions?: string[] | null
          notes?: string | null
          created_at?: string
        }
      }
      exercises: {
        Row: {
          id: string
          slug: string
          title: string
          description: string
          type: 'grounding' | 'breathing' | 'body_scan' | 'psychoeducation'
          intensity: 'very_gentle' | 'gentle' | 'medium'
          script: string
          created_at: string
        }
        Insert: {
          id?: string
          slug: string
          title: string
          description: string
          type: 'grounding' | 'breathing' | 'body_scan' | 'psychoeducation'
          intensity: 'very_gentle' | 'gentle' | 'medium'
          script: string
          created_at?: string
        }
        Update: {
          id?: string
          slug?: string
          title?: string
          description?: string
          type?: 'grounding' | 'breathing' | 'body_scan' | 'psychoeducation'
          intensity?: 'very_gentle' | 'gentle' | 'medium'
          script?: string
          created_at?: string
        }
      }
      user_exercise_events: {
        Row: {
          id: string
          user_id: string
          exercise_id: string
          started_at: string
          completed_at: string | null
          distress_before: number | null
          distress_after: number | null
          notes: string | null
        }
        Insert: {
          id?: string
          user_id: string
          exercise_id: string
          started_at?: string
          completed_at?: string | null
          distress_before?: number | null
          distress_after?: number | null
          notes?: string | null
        }
        Update: {
          id?: string
          user_id?: string
          exercise_id?: string
          started_at?: string
          completed_at?: string | null
          distress_before?: number | null
          distress_after?: number | null
          notes?: string | null
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}

