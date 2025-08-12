import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Admin credentials for demo
export const ADMIN_CREDENTIALS = {
  email: 'admin@beinghr.online',
  password: 'BeingHR2024!'
}

export type Database = {
  public: {
    Tables: {
      events: {
        Row: {
          id: string
          title: string
          description: string
          date: string
          location: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          description: string
          date: string
          location: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string
          date?: string
          location?: string
          updated_at?: string
        }
      }
      blogs: {
        Row: {
          id: string
          title: string
          content: string
          excerpt: string
          author: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          content: string
          excerpt: string
          author: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          content?: string
          excerpt?: string
          author?: string
          updated_at?: string
        }
      }
      gallery: {
        Row: {
          id: string
          title: string
          image_url: string
          description: string
          created_at: string
        }
        Insert: {
          id?: string
          title: string
          image_url: string
          description: string
          created_at?: string
        }
        Update: {
          id?: string
          title?: string
          image_url?: string
          description?: string
        }
      }
    }
  }
}