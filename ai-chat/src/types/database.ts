export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      messages: {
        Row: {
          id: string;
          user_id: string;
          thread_id: string;
          role: 'user' | 'assistant' | 'system';
          content: string;
          created_at: string;
          metadata: Json | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          thread_id: string;
          role: 'user' | 'assistant' | 'system';
          content: string;
          created_at?: string;
          metadata?: Json | null;
        };
        Update: {
          id?: string;
          user_id?: string;
          thread_id?: string;
          role?: 'user' | 'assistant' | 'system';
          content?: string;
          created_at?: string;
          metadata?: Json | null;
        };
      };
    };
    Views: {};
    Functions: {};
    Enums: {};
  };
}

export type Message = Database['public']['Tables']['messages']['Row'];
export type NewMessage = Database['public']['Tables']['messages']['Insert'];
