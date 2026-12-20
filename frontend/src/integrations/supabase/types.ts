export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      admin_audit_log: {
        Row: {
          id: string
          actor_id: string | null
          actor_username: string | null
          action: string
          entity: string
          entity_id: string | null
          entity_label: string | null
          details: Json | null
          created_at: string
        }
        Insert: {
          id?: string
          actor_id?: string | null
          actor_username?: string | null
          action: string
          entity: string
          entity_id?: string | null
          entity_label?: string | null
          details?: Json | null
          created_at?: string
        }
        Update: {
          id?: string
          actor_id?: string | null
          actor_username?: string | null
          action?: string
          entity?: string
          entity_id?: string | null
          entity_label?: string | null
          details?: Json | null
          created_at?: string
        }
        Relationships: []
      }
      ai_correction: {
        Row: {
          id: string
          user_id: string
          subject_level_id: string | null
          paper_text: string | null
          corrected_papers: Json | null
          overall_grade: number | null
          total_possible: number | null
          total_earned: number | null
          audit_ref: string | null
          model: string
          created_at: string
          source: string
          answer_files: Json | null
          paper_ref: Json | null
          mark_scheme_loaded: boolean
          mark_scheme_chars: number | null
          mark_scheme_path: string | null
          grounding_status: string
        }
        Insert: {
          id?: string
          user_id: string
          subject_level_id?: string | null
          paper_text?: string | null
          corrected_papers?: Json | null
          overall_grade?: number | null
          total_possible?: number | null
          total_earned?: number | null
          audit_ref?: string | null
          model?: string
          created_at?: string
          source?: string
          answer_files?: Json | null
          paper_ref?: Json | null
          mark_scheme_loaded?: boolean
          mark_scheme_chars?: number | null
          mark_scheme_path?: string | null
          grounding_status?: string
        }
        Update: {
          id?: string
          user_id?: string
          subject_level_id?: string | null
          paper_text?: string | null
          corrected_papers?: Json | null
          overall_grade?: number | null
          total_possible?: number | null
          total_earned?: number | null
          audit_ref?: string | null
          model?: string
          created_at?: string
          source?: string
          answer_files?: Json | null
          paper_ref?: Json | null
          mark_scheme_loaded?: boolean
          mark_scheme_chars?: number | null
          mark_scheme_path?: string | null
          grounding_status?: string
        }
        Relationships: []
      }

      announcement_reads: {
        Row: {
          announcement_id: string
          read_at: string
          user_id: string
        }
        Insert: {
          announcement_id: string
          read_at?: string
          user_id: string
        }
        Update: {
          announcement_id?: string
          read_at?: string
          user_id?: string
        }
        // Empty on purpose: user_id references auth.users, which is not part of
        // the generated public schema, so naming it here would not typecheck.
        Relationships: []
      }
      announcements: {
        Row: {
          content: string
          created_at: string
          id: string
          published_at: string
          title: string
        }
        Insert: {
          content: string
          created_at?: string
          id?: string
          published_at?: string
          title: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          published_at?: string
          title?: string
        }
        Relationships: []
      }
      bookmarks: {
        Row: {
          created_at: string
          id: string
          material_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          material_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          material_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bookmarks_material_id_fkey"
            columns: ["material_id"]
            isOneToOne: false
            referencedRelation: "study_materials"
            referencedColumns: ["id"]
          },
        ]
      }
      // PDPL: proof of which privacy/terms version an account accepted, and when
      // the server recorded it. Written only by handle_new_user (the auth
      // trigger) — a client cannot insert its own consent row.
      consent_records: {
        Row: {
          accepted_at: string
          document_version: string
          id: string
          kind: string
          source: string
          user_id: string
        }
        Insert: {
          accepted_at?: string
          document_version: string
          id?: string
          kind: string
          source?: string
          user_id: string
        }
        Update: {
          accepted_at?: string
          document_version?: string
          id?: string
          kind?: string
          source?: string
          user_id?: string
        }
        Relationships: []
      }
      content_feedback: {
        Row: {
          id: string
          user_id: string
          tool: string
          tool_label: string
          rating: string | null
          message: string
          status: string
          created_at: string
          resolved_at: string | null
          resolved_by: string | null
        }
        Insert: {
          id?: string
          user_id?: string
          tool: string
          tool_label?: string
          rating?: string | null
          message: string
          status?: string
          created_at?: string
          resolved_at?: string | null
          resolved_by?: string | null
        }
        Update: {
          id?: string
          user_id?: string
          tool?: string
          tool_label?: string
          rating?: string | null
          message?: string
          status?: string
          created_at?: string
          resolved_at?: string | null
          resolved_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "content_feedback_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      content_revisions: {
        Row: {
          id: string
          entity_type: string
          entity_id: string
          title: string | null
          content: string | null
          extra: Json | null
          version: number
          created_by: string | null
          created_by_username: string | null
          created_at: string
        }
        Insert: {
          id?: string
          entity_type: string
          entity_id: string
          title?: string | null
          content?: string | null
          extra?: Json | null
          version: number
          created_by?: string | null
          created_by_username?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          entity_type?: string
          entity_id?: string
          title?: string | null
          content?: string | null
          extra?: Json | null
          version?: number
          created_by?: string | null
          created_by_username?: string | null
          created_at?: string
        }
        Relationships: []
      }

      content_file_versions: {
        Row: {
          bucket: string
          created_at: string
          entity_id: string
          entity_type: string
          file_name: string
          file_path: string
          id: string
          slot: string
          uploaded_by: string
          version: number
        }
        Insert: {
          bucket: string
          created_at?: string
          entity_id: string
          entity_type: string
          file_name: string
          file_path: string
          id?: string
          slot?: string
          uploaded_by?: string
          version?: number
        }
        Update: {
          bucket?: string
          created_at?: string
          entity_id?: string
          entity_type?: string
          file_name?: string
          file_path?: string
          id?: string
          slot?: string
          uploaded_by?: string
          version?: number
        }
        Relationships: []
      }
      // PDPL: a data-subject request filed from /data-rights. RLS lets a reader
      // file and read their own; only admins change the outcome.
      data_requests: {
        Row: {
          email: string | null
          id: string
          kind: string
          note: string | null
          requested_at: string
          resolved_at: string | null
          resolved_by: string | null
          status: string
          user_id: string
        }
        Insert: {
          email?: string | null
          id?: string
          kind?: string
          note?: string | null
          requested_at?: string
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
          user_id: string
        }
        Update: {
          email?: string | null
          id?: string
          kind?: string
          note?: string | null
          requested_at?: string
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      email_suppressions: {
        Row: {
          created_at: string
          detail: string | null
          email: string
          reason: string
        }
        Insert: {
          created_at?: string
          detail?: string | null
          email: string
          reason: string
        }
        Update: {
          created_at?: string
          detail?: string | null
          email?: string
          reason?: string
        }
        Relationships: []
      }
      flashcard_progress: {
        Row: {
          ease_factor: number
          flashcard_id: string
          id: string
          interval_days: number
          last_reviewed_at: string | null
          next_review_at: string
          repetitions: number
          user_id: string
        }
        Insert: {
          ease_factor?: number
          flashcard_id: string
          id?: string
          interval_days?: number
          last_reviewed_at?: string | null
          next_review_at?: string
          repetitions?: number
          user_id: string
        }
        Update: {
          ease_factor?: number
          flashcard_id?: string
          id?: string
          interval_days?: number
          last_reviewed_at?: string | null
          next_review_at?: string
          repetitions?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "flashcard_progress_flashcard_id_fkey"
            columns: ["flashcard_id"]
            isOneToOne: false
            referencedRelation: "flashcards"
            referencedColumns: ["id"]
          },
        ]
      }
      flashcard_sets: {
        Row: {
          created_at: string
          description: string | null
          id: string
          published_at: string | null
          published_by: string | null
          review_notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: Database["public"]["Enums"]["content_status"]
          submitted_at: string | null
          submitted_by: string | null
          title: string
          topic_id: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          published_at?: string | null
          published_by?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["content_status"]
          submitted_at?: string | null
          submitted_by?: string | null
          title: string
          topic_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          published_at?: string | null
          published_by?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["content_status"]
          submitted_at?: string | null
          submitted_by?: string | null
          title?: string
          topic_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "flashcard_sets_topic_id_fkey"
            columns: ["topic_id"]
            isOneToOne: false
            referencedRelation: "topics"
            referencedColumns: ["id"]
          },
        ]
      }
      flashcards: {
        Row: {
          back: string
          created_at: string
          front: string
          id: string
          set_id: string
          sort_order: number
        }
        Insert: {
          back: string
          created_at?: string
          front: string
          id?: string
          set_id: string
          sort_order?: number
        }
        Update: {
          back?: string
          created_at?: string
          front?: string
          id?: string
          set_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "flashcards_set_id_fkey"
            columns: ["set_id"]
            isOneToOne: false
            referencedRelation: "flashcard_sets"
            referencedColumns: ["id"]
          },
        ]
      }
      homework: {
        Row: {
          created_at: string
          description: string | null
          due_date: string | null
          id: string
          title: string
          topic_id: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          due_date?: string | null
          id?: string
          title: string
          topic_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          due_date?: string | null
          id?: string
          title?: string
          topic_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "homework_topic_id_fkey"
            columns: ["topic_id"]
            isOneToOne: false
            referencedRelation: "topics"
            referencedColumns: ["id"]
          },
        ]
      }
      homework_submissions: {
        Row: {
          content: string | null
          correction_file_url: string | null
          feedback: string | null
          file_url: string | null
          grade: string | null
          graded_at: string | null
          homework_id: string
          id: string
          status: string
          submitted_at: string
          user_id: string
        }
        Insert: {
          content?: string | null
          correction_file_url?: string | null
          feedback?: string | null
          file_url?: string | null
          grade?: string | null
          graded_at?: string | null
          homework_id: string
          id?: string
          status?: string
          submitted_at?: string
          user_id: string
        }
        Update: {
          content?: string | null
          correction_file_url?: string | null
          feedback?: string | null
          file_url?: string | null
          grade?: string | null
          graded_at?: string | null
          homework_id?: string
          id?: string
          status?: string
          submitted_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "homework_submissions_homework_id_fkey"
            columns: ["homework_id"]
            isOneToOne: false
            referencedRelation: "homework"
            referencedColumns: ["id"]
          },
        ]
      }
      lesson_progress: {
        Row: {
          completed: boolean
          completed_at: string | null
          created_at: string
          id: string
          lesson_id: string
          user_id: string
        }
        Insert: {
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          id?: string
          lesson_id: string
          user_id: string
        }
        Update: {
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          id?: string
          lesson_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lesson_progress_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      lessons: {
        Row: {
          content: string | null
          created_at: string
          id: string
          published_at: string | null
          published_by: string | null
          review_notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          sort_order: number
          status: Database["public"]["Enums"]["content_status"]
          submitted_at: string | null
          submitted_by: string | null
          title: string
          topic_id: string
          updated_at: string
          video_url: string | null
          zoom_url: string | null
        }
        Insert: {
          content?: string | null
          created_at?: string
          id?: string
          published_at?: string | null
          published_by?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          sort_order?: number
          status?: Database["public"]["Enums"]["content_status"]
          submitted_at?: string | null
          submitted_by?: string | null
          title: string
          topic_id: string
          updated_at?: string
          video_url?: string | null
          zoom_url?: string | null
        }
        Update: {
          content?: string | null
          created_at?: string
          id?: string
          published_at?: string | null
          published_by?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          sort_order?: number
          status?: Database["public"]["Enums"]["content_status"]
          submitted_at?: string | null
          submitted_by?: string | null
          title?: string
          topic_id?: string
          updated_at?: string
          video_url?: string | null
          zoom_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lessons_topic_id_fkey"
            columns: ["topic_id"]
            isOneToOne: false
            referencedRelation: "topics"
            referencedColumns: ["id"]
          },
        ]
      }
      learning_objectives: {
        Row: {
          code: string
          created_at: string
          id: string
          published_at: string | null
          published_by: string | null
          review_notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          sort_order: number
          statement: string
          status: Database["public"]["Enums"]["content_status"]
          submitted_at: string | null
          submitted_by: string | null
          teach: string | null
          topic_id: string
          updated_at: string
        }
        Insert: {
          code: string
          created_at?: string
          id?: string
          published_at?: string | null
          published_by?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          sort_order?: number
          statement: string
          status?: Database["public"]["Enums"]["content_status"]
          submitted_at?: string | null
          submitted_by?: string | null
          teach?: string | null
          topic_id: string
          updated_at?: string
        }
        Update: {
          code?: string
          created_at?: string
          id?: string
          published_at?: string | null
          published_by?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          sort_order?: number
          statement?: string
          status?: Database["public"]["Enums"]["content_status"]
          submitted_at?: string | null
          submitted_by?: string | null
          teach?: string | null
          topic_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "learning_objectives_topic_id_fkey"
            columns: ["topic_id"]
            isOneToOne: false
            referencedRelation: "topics"
            referencedColumns: ["id"]
          },
        ]
      }
      login_lookup_throttle: {
        Row: {
          attempts: number
          client_key: string
          updated_at: string
          window_started_at: string
        }
        Insert: {
          attempts?: number
          client_key: string
          updated_at?: string
          window_started_at?: string
        }
        Update: {
          attempts?: number
          client_key?: string
          updated_at?: string
          window_started_at?: string
        }
        Relationships: []
      }
      mark_disputes: {
        Row: {
          audit_ref: string
          correction_id: string | null
          created_at: string
          id: string
          marks: number
          point: string
          question: string
          reason: string
          resolution_note: string | null
          resolved_at: string | null
          resolved_by: string | null
          status: string
          user_id: string
          verdict: string
        }
        Insert: {
          audit_ref: string
          correction_id?: string | null
          created_at?: string
          id?: string
          marks?: number
          point: string
          question: string
          reason: string
          resolution_note?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
          user_id: string
          verdict?: string
        }
        Update: {
          audit_ref?: string
          correction_id?: string | null
          created_at?: string
          id?: string
          marks?: number
          point?: string
          question?: string
          reason?: string
          resolution_note?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
          user_id?: string
          verdict?: string
        }
        Relationships: [
          {
            foreignKeyName: "mark_disputes_correction_id_fkey"
            columns: ["correction_id"]
            isOneToOne: false
            referencedRelation: "ai_correction"
            referencedColumns: ["id"]
          },
        ]
      }
      material_progress: {
        Row: {
          completed: boolean
          completed_at: string | null
          created_at: string
          id: string
          material_id: string
          review_later: boolean
          updated_at: string
          user_id: string
        }
        Insert: {
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          id?: string
          material_id: string
          review_later?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          id?: string
          material_id?: string
          review_later?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "material_progress_material_id_fkey"
            columns: ["material_id"]
            isOneToOne: false
            referencedRelation: "study_materials"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          created_at: string
          id: string
          message: string
          read: boolean
          title: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          message: string
          read?: boolean
          title: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          message?: string
          read?: boolean
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      objective_reviews: {
        Row: {
          created_at: string
          due_at: string
          lapses: number
          last_correct: boolean | null
          last_reviewed_at: string
          objective_id: string
          reviews: number
          stage: number
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          due_at?: string
          lapses?: number
          last_correct?: boolean | null
          last_reviewed_at?: string
          objective_id: string
          reviews?: number
          stage?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          due_at?: string
          lapses?: number
          last_correct?: boolean | null
          last_reviewed_at?: string
          objective_id?: string
          reviews?: number
          stage?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "objective_reviews_objective_id_fkey"
            columns: ["objective_id"]
            isOneToOne: false
            referencedRelation: "learning_objectives"
            referencedColumns: ["id"]
          },
        ]
      }
      parent_student_links: {
        Row: {
          created_at: string
          id: string
          parent_id: string
          student_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          parent_id: string
          student_id: string
        }
        Update: {
          created_at?: string
          id?: string
          parent_id?: string
          student_id?: string
        }
        Relationships: []
      }
      past_paper_attempts: {
        Row: {
          corrected_papers: Json | null
          created_at: string
          duration_seconds: number | null
          id: string
          paper_id: string | null
          paper_number: string | null
          paper_title: string
          percentage: number | null
          score: number
          session: string | null
          time_limit_seconds: number | null
          total_marks: number
          user_id: string
          xp_earned: number
          year: number | null
        }
        Insert: {
          corrected_papers?: Json | null
          created_at?: string
          duration_seconds?: number | null
          id?: string
          paper_id?: string | null
          paper_number?: string | null
          paper_title: string
          percentage?: number | null
          score?: number
          session?: string | null
          time_limit_seconds?: number | null
          total_marks?: number
          user_id: string
          xp_earned?: number
          year?: number | null
        }
        Update: {
          corrected_papers?: Json | null
          created_at?: string
          duration_seconds?: number | null
          id?: string
          paper_id?: string | null
          paper_number?: string | null
          paper_title?: string
          percentage?: number | null
          score?: number
          session?: string | null
          time_limit_seconds?: number | null
          total_marks?: number
          user_id?: string
          xp_earned?: number
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "past_paper_attempts_paper_id_fkey"
            columns: ["paper_id"]
            isOneToOne: false
            referencedRelation: "past_papers"
            referencedColumns: ["id"]
          },
        ]
      }
      past_paper_link_checks: {
        Row: {
          checked_at: string
          content_type: string | null
          created_paper_id: string | null
          error: string | null
          file_name: string | null
          host: string | null
          id: string
          ok: boolean
          paper_id: string | null
          review_status: string
          reviewed_at: string | null
          reviewed_by: string | null
          session: string | null
          slot: string
          source: string
          source_code: string | null
          status: number | null
          url: string
          year: number | null
        }
        Insert: {
          checked_at?: string
          content_type?: string | null
          created_paper_id?: string | null
          error?: string | null
          file_name?: string | null
          host?: string | null
          id?: string
          ok?: boolean
          paper_id?: string | null
          review_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          session?: string | null
          slot: string
          source?: string
          source_code?: string | null
          status?: number | null
          url: string
          year?: number | null
        }
        Update: {
          checked_at?: string
          content_type?: string | null
          created_paper_id?: string | null
          error?: string | null
          file_name?: string | null
          host?: string | null
          id?: string
          ok?: boolean
          paper_id?: string | null
          review_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          session?: string | null
          slot?: string
          source?: string
          source_code?: string | null
          status?: number | null
          url?: string
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "past_paper_link_checks_created_paper_id_fkey"
            columns: ["created_paper_id"]
            isOneToOne: false
            referencedRelation: "past_papers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "past_paper_link_checks_paper_id_fkey"
            columns: ["paper_id"]
            isOneToOne: false
            referencedRelation: "past_papers"
            referencedColumns: ["id"]
          },
        ]
      }
      plans: {
        Row: {
          description: string | null
          id: string
          months: number
          name: string
          price_monthly: number
          /** What is actually billed for the whole term (e.g. 60 for 3 months). */
          price_total: number
          /** Stripe Price billed for this plan; the checkout function verifies it
           *  matches price_total/months before charging. Null on the free plan. */
          stripe_price_id: string | null
        }
        Insert: {
          description?: string | null
          id: string
          months?: number
          name: string
          price_monthly: number
          price_total?: number
          stripe_price_id?: string | null
        }
        Update: {
          description?: string | null
          id?: string
          months?: number
          name?: string
          price_monthly?: number
          price_total?: number
          stripe_price_id?: string | null
        }
        Relationships: []
      }
      paper_statements: {
        Row: {
          created_at: string
          paper_id: string
          role: string
          statement_id: string
        }
        Insert: {
          created_at?: string
          paper_id: string
          role: string
          statement_id: string
        }
        Update: {
          created_at?: string
          paper_id?: string
          role?: string
          statement_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "paper_statements_paper_id_fkey"
            columns: ["paper_id"]
            isOneToOne: false
            referencedRelation: "spec_papers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "paper_statements_statement_id_fkey"
            columns: ["statement_id"]
            isOneToOne: false
            referencedRelation: "syllabus_statements"
            referencedColumns: ["id"]
          },
        ]
      }
      past_papers: {
        Row: {
          created_at: string
          /** Generated from `mark_scheme_url` — see 20261114120000. Never writable. */
          has_mark_scheme: boolean
          id: string
          level: Database["public"]["Enums"]["subject_level"] | null
          mark_scheme_url: string | null
          /** Google Drive file for this paper — see 20261126130000. */
          drive_file_id: string | null
          /** Staged copy in the site's /papers/ folder — see 20261126120000. */
          hosted_paper_key: string | null
          /** Board's own URL for this exact paper — see 20261125170000. */
          official_paper_url: string | null
          paper_number: string | null
          paper_url: string | null
          session: string | null
          source_url: string | null
          subject_slug: string | null
          title: string
          topic_id: string | null
          updated_at: string
          year: number
        }
        Insert: {
          created_at?: string
          id?: string
          level?: Database["public"]["Enums"]["subject_level"] | null
          mark_scheme_url?: string | null
          drive_file_id?: string | null
          hosted_paper_key?: string | null
          official_paper_url?: string | null
          paper_number?: string | null
          paper_url?: string | null
          session?: string | null
          source_url?: string | null
          subject_slug?: string | null
          title: string
          topic_id?: string | null
          updated_at?: string
          year: number
        }
        Update: {
          created_at?: string
          id?: string
          level?: Database["public"]["Enums"]["subject_level"] | null
          mark_scheme_url?: string | null
          drive_file_id?: string | null
          hosted_paper_key?: string | null
          official_paper_url?: string | null
          paper_number?: string | null
          paper_url?: string | null
          session?: string | null
          source_url?: string | null
          subject_slug?: string | null
          title?: string
          topic_id?: string | null
          updated_at?: string
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "past_papers_topic_id_fkey"
            columns: ["topic_id"]
            isOneToOne: false
            referencedRelation: "topics"
            referencedColumns: ["id"]
          },
        ]
      }
      download_leads: {
        Row: {
          consented_at: string
          email: string
          /** `lower(btrim(email))`, generated — see `20261125190000`. */
          email_normalized: string | null
          id: string
          source: string
        }
        Insert: {
          consented_at?: string
          email: string
          email_normalized?: string | null
          id?: string
          source?: string
        }
        Update: {
          consented_at?: string
          email?: string
          email_normalized?: string | null
          id?: string
          source?: string
        }
        Relationships: []
      }
      exam_dates: {
        Row: {
          created_at: string
          exam_at: string
          id: string
          paper_label: string
          subject_level_id: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          exam_at: string
          id?: string
          paper_label: string
          subject_level_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          exam_at?: string
          id?: string
          paper_label?: string
          subject_level_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      question_timings: {
        Row: {
          created_at: string
          id: string
          ordinal: number
          question_id: string | null
          quiz_id: string
          seconds: number
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          ordinal?: number
          question_id?: string | null
          quiz_id: string
          seconds: number
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          ordinal?: number
          question_id?: string | null
          quiz_id?: string
          seconds?: number
          user_id?: string
        }
        Relationships: []
      }
      practice_attempts: {
        Row: {
          attempts_count: number
          created_at: string
          id: string
          last_attempt_at: string
          last_correct: boolean
          question_id: string
          user_id: string
        }
        Insert: {
          attempts_count?: number
          created_at?: string
          id?: string
          last_attempt_at?: string
          last_correct: boolean
          question_id: string
          user_id: string
        }
        Update: {
          attempts_count?: number
          created_at?: string
          id?: string
          last_attempt_at?: string
          last_correct?: boolean
          question_id?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          email: string | null
          full_name: string
          id: string
          accent: string | null
          skin: string | null
          theme: string | null
          updated_at: string
          user_id: string
          username: string | null
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          full_name?: string
          id?: string
          accent?: string | null
          skin?: string | null
          theme?: string | null
          updated_at?: string
          user_id: string
          username?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          full_name?: string
          id?: string
          accent?: string | null
          skin?: string | null
          theme?: string | null
          updated_at?: string
          user_id?: string
          username?: string | null
        }
        Relationships: []
      }
      question_bookmarks: {
        Row: {
          created_at: string
          id: string
          note: string | null
          question_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          note?: string | null
          question_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          note?: string | null
          question_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "question_bookmarks_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
        ]
      }
      questions: {
        Row: {
          correct_option: number
          created_at: string
          difficulty: string
          explanation: string | null
          id: string
          objective_id: string | null
          options: Json
          question_text: string
          quiz_id: string
          sort_order: number
          // The syllabus statement this question tests (migration
          // 20261009220000). NULL for the legacy bank.
          statement_id: string | null
        }
        Insert: {
          correct_option?: number
          created_at?: string
          difficulty?: string
          explanation?: string | null
          id?: string
          objective_id?: string | null
          options?: Json
          question_text: string
          quiz_id: string
          sort_order?: number
          statement_id?: string | null
        }
        Update: {
          correct_option?: number
          created_at?: string
          difficulty?: string
          explanation?: string | null
          id?: string
          objective_id?: string | null
          options?: Json
          question_text?: string
          quiz_id?: string
          sort_order?: number
          statement_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "questions_quiz_id_fkey"
            columns: ["quiz_id"]
            isOneToOne: false
            referencedRelation: "quizzes"
            referencedColumns: ["id"]
          },
        ]
      }
      quiz_attempts: {
        Row: {
          answers: Json | null
          completed_at: string | null
          correction_file_url: string | null
          created_at: string
          id: string
          quiz_id: string
          score: number | null
          started_at: string
          submission_file_url: string | null
          total_questions: number | null
          user_id: string
        }
        Insert: {
          answers?: Json | null
          completed_at?: string | null
          correction_file_url?: string | null
          created_at?: string
          id?: string
          quiz_id: string
          score?: number | null
          started_at?: string
          submission_file_url?: string | null
          total_questions?: number | null
          user_id: string
        }
        Update: {
          answers?: Json | null
          completed_at?: string | null
          correction_file_url?: string | null
          created_at?: string
          id?: string
          quiz_id?: string
          score?: number | null
          started_at?: string
          submission_file_url?: string | null
          total_questions?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "quiz_attempts_quiz_id_fkey"
            columns: ["quiz_id"]
            isOneToOne: false
            referencedRelation: "quizzes"
            referencedColumns: ["id"]
          },
        ]
      }
      quizzes: {
        Row: {
          created_at: string
          description: string | null
          exam_file_url: string | null
          exam_type: string
          id: string
          is_ai_generated: boolean
          is_published: boolean
          published_at: string | null
          published_by: string | null
          review_notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: Database["public"]["Enums"]["content_status"]
          submitted_at: string | null
          submitted_by: string | null
          time_limit_minutes: number | null
          title: string
          topic_id: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          exam_file_url?: string | null
          exam_type?: string
          id?: string
          is_ai_generated?: boolean
          is_published?: boolean
          published_at?: string | null
          published_by?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["content_status"]
          submitted_at?: string | null
          submitted_by?: string | null
          time_limit_minutes?: number | null
          title: string
          topic_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          exam_file_url?: string | null
          exam_type?: string
          id?: string
          is_ai_generated?: boolean
          is_published?: boolean
          published_at?: string | null
          published_by?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["content_status"]
          submitted_at?: string | null
          submitted_by?: string | null
          time_limit_minutes?: number | null
          title?: string
          topic_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "quizzes_topic_id_fkey"
            columns: ["topic_id"]
            isOneToOne: false
            referencedRelation: "topics"
            referencedColumns: ["id"]
          },
        ]
      }
      spec_papers: {
        Row: {
          code: string
          created_at: string
          duration_minutes: number | null
          id: string
          marks: number | null
          name: string
          scope: string
          sort_order: number
          spec_url: string
          subject_level_id: string
          syllabus_years: string | null
          tier: string | null
          updated_at: string
          weight_percent: number | null
        }
        Insert: {
          code: string
          created_at?: string
          duration_minutes?: number | null
          id?: string
          marks?: number | null
          name: string
          scope: string
          sort_order?: number
          spec_url: string
          subject_level_id: string
          syllabus_years?: string | null
          tier?: string | null
          updated_at?: string
          weight_percent?: number | null
        }
        Update: {
          code?: string
          created_at?: string
          duration_minutes?: number | null
          id?: string
          marks?: number | null
          name?: string
          scope?: string
          sort_order?: number
          spec_url?: string
          subject_level_id?: string
          syllabus_years?: string | null
          tier?: string | null
          updated_at?: string
          weight_percent?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "spec_papers_subject_level_id_fkey"
            columns: ["subject_level_id"]
            isOneToOne: false
            referencedRelation: "subject_levels"
            referencedColumns: ["id"]
          },
        ]
      }
      study_materials: {
        Row: {
          /** Set on a note written for one paper; null on the 406 topic notes. */
          content: string | null
          created_at: string
          file_url: string | null
          id: string
          material_type: string
          page_count: number | null
          paper_id: string | null
          preview_url: string | null
          published_at: string | null
          published_by: string | null
          review_notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          source_range: string | null
          status: Database["public"]["Enums"]["content_status"]
          submitted_at: string | null
          submitted_by: string | null
          title: string
          topic_id: string | null
          updated_at: string
        }
        Insert: {
          content?: string | null
          created_at?: string
          file_url?: string | null
          id?: string
          material_type?: string
          page_count?: number | null
          paper_id?: string | null
          preview_url?: string | null
          published_at?: string | null
          published_by?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          source_range?: string | null
          status?: Database["public"]["Enums"]["content_status"]
          submitted_at?: string | null
          submitted_by?: string | null
          title: string
          topic_id?: string | null
          updated_at?: string
        }
        Update: {
          content?: string | null
          created_at?: string
          file_url?: string | null
          id?: string
          material_type?: string
          page_count?: number | null
          paper_id?: string | null
          preview_url?: string | null
          published_at?: string | null
          published_by?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          source_range?: string | null
          status?: Database["public"]["Enums"]["content_status"]
          submitted_at?: string | null
          submitted_by?: string | null
          title?: string
          topic_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "study_materials_paper_id_fkey"
            columns: ["paper_id"]
            isOneToOne: false
            referencedRelation: "spec_papers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "study_materials_topic_id_fkey"
            columns: ["topic_id"]
            isOneToOne: false
            referencedRelation: "topics"
            referencedColumns: ["id"]
          },
        ]
      }
      // Wellbeing/gamification preferences. Written only through the
      // my_study_prefs()/set_study_prefs() RPCs, never from the client table API.
      student_prefs: {
        Row: {
          animations_enabled: boolean
          created_at: string
          encouragement_enabled: boolean
          leaderboard_visible: boolean
          reminders_enabled: boolean
          session_minutes: number
          updated_at: string
          user_id: string
          weekly_goal_days: number
        }
        Insert: {
          animations_enabled?: boolean
          created_at?: string
          encouragement_enabled?: boolean
          leaderboard_visible?: boolean
          reminders_enabled?: boolean
          session_minutes?: number
          updated_at?: string
          user_id: string
          weekly_goal_days?: number
        }
        Update: {
          animations_enabled?: boolean
          created_at?: string
          encouragement_enabled?: boolean
          leaderboard_visible?: boolean
          reminders_enabled?: boolean
          session_minutes?: number
          updated_at?: string
          user_id?: string
          weekly_goal_days?: number
        }
        // Empty on purpose: user_id references auth.users, which is not part of
        // the generated public schema, so naming it here would not typecheck.
        Relationships: []
      }
      // Focus sessions (10/20/30 minutes). A student's own row; changed through
      // start_study_session()/finish_study_session()/resume_study_session().
      study_sessions: {
        Row: {
          elapsed_seconds: number
          ended_at: string | null
          id: string
          /** Last sign of life; staleness is measured from here, not started_at. */
          last_activity_at: string
          planned_minutes: number
          started_at: string
          status: string
          user_id: string
        }
        Insert: {
          elapsed_seconds?: number
          ended_at?: string | null
          id?: string
          last_activity_at?: string
          planned_minutes: number
          started_at?: string
          status?: string
          user_id: string
        }
        Update: {
          elapsed_seconds?: number
          ended_at?: string | null
          id?: string
          last_activity_at?: string
          planned_minutes?: number
          started_at?: string
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      study_plans: {
        Row: {
          ai_generated: boolean
          ai_model: string | null
          content: string
          created_at: string
          end_date: string | null
          id: string
          start_date: string | null
          subject_level_id: string | null
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          ai_generated?: boolean
          ai_model?: string | null
          content: string
          created_at?: string
          end_date?: string | null
          id?: string
          start_date?: string | null
          subject_level_id?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          ai_generated?: boolean
          ai_model?: string | null
          content?: string
          created_at?: string
          end_date?: string | null
          id?: string
          start_date?: string | null
          subject_level_id?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      subject_levels: {
        Row: {
          board: string | null
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          level: Database["public"]["Enums"]["subject_level"]
          sort_order: number
          subject_id: string
          updated_at: string
        }
        Insert: {
          board?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          level: Database["public"]["Enums"]["subject_level"]
          sort_order?: number
          subject_id: string
          updated_at?: string
        }
        Update: {
          board?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          level?: Database["public"]["Enums"]["subject_level"]
          sort_order?: number
          subject_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "subject_levels_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
        ]
      }
      subjects: {
        Row: {
          color: string
          created_at: string
          description: string | null
          icon: string
          id: string
          is_active: boolean
          name: string
          slug: string
          sort_order: number
          updated_at: string
        }
        Insert: {
          color?: string
          created_at?: string
          description?: string | null
          icon?: string
          id?: string
          is_active?: boolean
          name: string
          slug: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          color?: string
          created_at?: string
          description?: string | null
          icon?: string
          id?: string
          is_active?: boolean
          name?: string
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      syllabus_statements: {
        Row: {
          area: string | null
          board: string
          code: string
          created_at: string
          id: string
          level: string
          published_at: string | null
          published_by: string | null
          review_notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          sort_order: number
          source_url: string | null
          spec_code: string
          spec_statement_id: string | null
          status: Database["public"]["Enums"]["content_status"]
          subject_level_id: string | null
          submitted_at: string | null
          submitted_by: string | null
          syllabus_years: string | null
          tier: string
          title: string
          topic_id: string | null
          updated_at: string
        }
        Insert: {
          area?: string | null
          board: string
          code: string
          created_at?: string
          id?: string
          level: string
          published_at?: string | null
          published_by?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          sort_order?: number
          source_url?: string | null
          spec_code: string
          spec_statement_id?: string | null
          status?: Database["public"]["Enums"]["content_status"]
          subject_level_id?: string | null
          submitted_at?: string | null
          submitted_by?: string | null
          syllabus_years?: string | null
          tier?: string
          title?: string
          topic_id?: string | null
          updated_at?: string
        }
        Update: {
          area?: string | null
          board?: string
          code?: string
          created_at?: string
          id?: string
          level?: string
          published_at?: string | null
          published_by?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          sort_order?: number
          source_url?: string | null
          spec_code?: string
          spec_statement_id?: string | null
          status?: Database["public"]["Enums"]["content_status"]
          subject_level_id?: string | null
          submitted_at?: string | null
          submitted_by?: string | null
          syllabus_years?: string | null
          tier?: string
          title?: string
          topic_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "syllabus_statements_subject_level_id_fkey"
            columns: ["subject_level_id"]
            isOneToOne: false
            referencedRelation: "subject_levels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "syllabus_statements_topic_id_fkey"
            columns: ["topic_id"]
            isOneToOne: false
            referencedRelation: "topics"
            referencedColumns: ["id"]
          },
        ]
      }
      content_versions: {
        Row: {
          created_at: string
          created_by: string | null
          entity_id: string
          entity_type: string
          id: string
          note: string | null
          reviewed_by: string | null
          snapshot: Json
          status: Database["public"]["Enums"]["content_status"]
          version: number
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          entity_id: string
          entity_type: string
          id?: string
          note?: string | null
          reviewed_by?: string | null
          snapshot: Json
          status: Database["public"]["Enums"]["content_status"]
          version: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          entity_id?: string
          entity_type?: string
          id?: string
          note?: string | null
          reviewed_by?: string | null
          snapshot?: Json
          status?: Database["public"]["Enums"]["content_status"]
          version?: number
        }
        Relationships: []
      }
      spec_sources: {
        Row: {
          board: string
          content_pages: string | null
          created_at: string
          exam_years: string | null
          id: string
          inventory_key: string
          is_current: boolean
          notes: string | null
          qualification_title: string
          retrieved_at: string
          sha256: string
          source_url: string
          spec_code: string
          subject: string
          superseded_by: string | null
          version_label: string
        }
        Insert: {
          board: string
          content_pages?: string | null
          created_at?: string
          exam_years?: string | null
          id?: string
          inventory_key: string
          is_current?: boolean
          notes?: string | null
          qualification_title: string
          retrieved_at: string
          sha256: string
          source_url: string
          spec_code: string
          subject: string
          superseded_by?: string | null
          version_label: string
        }
        Update: {
          board?: string
          content_pages?: string | null
          created_at?: string
          exam_years?: string | null
          id?: string
          inventory_key?: string
          is_current?: boolean
          notes?: string | null
          qualification_title?: string
          retrieved_at?: string
          sha256?: string
          source_url?: string
          spec_code?: string
          subject?: string
          superseded_by?: string | null
          version_label?: string
        }
        Relationships: []
      }
      spec_statements: {
        Row: {
          created_at: string
          display_text: string | null
          display_text_kind: string
          flags: string | null
          guidance_internal: string | null
          id: string
          level: Database["public"]["Enums"]["subject_level"] | null
          official_ref: string | null
          pdf_page: number | null
          published_at: string | null
          published_by: string | null
          record_key: string
          ref_is_official: boolean
          review_notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          sort_order: number
          spec_source_id: string
          status: Database["public"]["Enums"]["content_status"]
          sub_heading: string | null
          submitted_at: string | null
          submitted_by: string | null
          subtopic: string | null
          tier_or_route: string | null
          topic: string | null
          unit_type: string
          updated_at: string
          wording_internal: string
        }
        Insert: {
          created_at?: string
          display_text?: string | null
          display_text_kind?: string
          flags?: string | null
          guidance_internal?: string | null
          id?: string
          level?: Database["public"]["Enums"]["subject_level"] | null
          official_ref?: string | null
          pdf_page?: number | null
          published_at?: string | null
          published_by?: string | null
          record_key: string
          ref_is_official?: boolean
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          sort_order: number
          spec_source_id: string
          status?: Database["public"]["Enums"]["content_status"]
          sub_heading?: string | null
          submitted_at?: string | null
          submitted_by?: string | null
          subtopic?: string | null
          tier_or_route?: string | null
          topic?: string | null
          unit_type?: string
          updated_at?: string
          wording_internal: string
        }
        Update: {
          created_at?: string
          display_text?: string | null
          display_text_kind?: string
          flags?: string | null
          guidance_internal?: string | null
          id?: string
          level?: Database["public"]["Enums"]["subject_level"] | null
          official_ref?: string | null
          pdf_page?: number | null
          published_at?: string | null
          published_by?: string | null
          record_key?: string
          ref_is_official?: boolean
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          sort_order?: number
          spec_source_id?: string
          status?: Database["public"]["Enums"]["content_status"]
          sub_heading?: string | null
          submitted_at?: string | null
          submitted_by?: string | null
          subtopic?: string | null
          tier_or_route?: string | null
          topic?: string | null
          unit_type?: string
          updated_at?: string
          wording_internal?: string
        }
        Relationships: []
      }
      topics: {
        Row: {
          created_at: string
          description: string | null
          id: string
          name: string
          published_at: string | null
          published_by: string | null
          review_notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          slug: string | null
          sort_order: number
          status: Database["public"]["Enums"]["content_status"]
          subject_level_id: string | null
          submitted_at: string | null
          submitted_by: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          name: string
          published_at?: string | null
          published_by?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          slug?: string | null
          sort_order?: number
          status?: Database["public"]["Enums"]["content_status"]
          subject_level_id?: string | null
          submitted_at?: string | null
          submitted_by?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          published_at?: string | null
          published_by?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          slug?: string | null
          sort_order?: number
          status?: Database["public"]["Enums"]["content_status"]
          subject_level_id?: string | null
          submitted_at?: string | null
          submitted_by?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "topics_subject_level_id_fkey"
            columns: ["subject_level_id"]
            isOneToOne: false
            referencedRelation: "subject_levels"
            referencedColumns: ["id"]
          },
        ]
      }
      teacher_subjects: {
        Row: {
          created_at: string
          created_by: string | null
          subject_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          subject_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          subject_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "teacher_subjects_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          is_approved: boolean
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          is_approved?: boolean
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_approved?: boolean
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          id: string
          user_id: string
          plan_id: string
          status: string
          starts_at: string | null
          ends_at: string | null
          created_at: string
          updated_at: string
          payment_method: string | null
          full_name: string | null
          receipt_url: string | null
          receipt_path: string | null
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          /** Raw Stripe status; `status` is the app vocabulary derived from it. */
          stripe_status: string | null
          trial_ends_at: string | null
          cancel_at_period_end: boolean
        }
        Insert: {
          id?: string
          user_id: string
          plan_id: string
          status?: string
          starts_at?: string | null
          ends_at?: string | null
          created_at?: string
          updated_at?: string
          payment_method?: string | null
          full_name?: string | null
          receipt_url?: string | null
          receipt_path?: string | null
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          stripe_status?: string | null
          trial_ends_at?: string | null
          cancel_at_period_end?: boolean
        }
        Update: {
          id?: string
          user_id?: string
          plan_id?: string
          status?: string
          starts_at?: string | null
          ends_at?: string | null
          created_at?: string
          updated_at?: string
          payment_method?: string | null
          full_name?: string | null
          receipt_url?: string | null
          receipt_path?: string | null
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          stripe_status?: string | null
          trial_ends_at?: string | null
          cancel_at_period_end?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "subscriptions_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "plans"
            referencedColumns: ["id"]
          },
        ]
      }
      student_subject_prefs: {
        Row: {
          user_id: string
          subject_level_id: string
          created_at: string
        }
        Insert: {
          user_id: string
          subject_level_id: string
          created_at?: string
        }
        Update: {
          user_id?: string
          subject_level_id?: string
          created_at?: string
        }
        Relationships: []
      }
      weekly_reports: {
        Row: {
          file_name: string
          file_url: string
          id: string
          student_user_id: string
          uploaded_at: string
          uploaded_by: string
          week_label: string | null
        }
        Insert: {
          file_name: string
          file_url: string
          id?: string
          student_user_id: string
          uploaded_at?: string
          uploaded_by: string
          week_label?: string | null
        }
        Update: {
          file_name?: string
          file_url?: string
          id?: string
          student_user_id?: string
          uploaded_at?: string
          uploaded_by?: string
          week_label?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      // Deck titles and card counts for the public /flashcards catalogue
      // (supabase/migrations/20261125220000_public_flashcard_catalogue.sql).
      // Deliberately contains no card text; the base tables stay authenticated.
      flashcard_catalogue: {
        Row: {
          id: string
          topic_id: string | null
          title: string
          description: string | null
          created_at: string
          updated_at: string
          topic_name: string | null
          card_count: number
        }
        Relationships: []
      }
      leaderboard_public: {
        Row: {
          user_id: string
          display_name: string
          xp_all_time: number
          xp_30d: number
        }
        Relationships: []
      }
    }
    Functions: {
      // One live session per account (supabase/migrations/20261107100000_one_live_session.sql).
      claim_live_session: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      my_session_state: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      // Self-service username change, under the signup rules
      // (supabase/migrations/20261022170000_self_service_username.sql).
      set_my_username: {
        Args: { _username: string }
        Returns: {
          ok: boolean
          username?: string
          error?: "invalid" | "taken" | "unchanged" | "missing"
          message?: string
        }
      }
      // The parent dashboard's one exact-email lookup, parent-only and
      // SECURITY DEFINER (supabase/migrations/20261029210000_security_hardening_anon_rpcs.sql).
      // `profiles` itself is readable only for a parent's own linked children.
      lookup_student_for_linking: {
        Args: { p_email: string }
        Returns: { user_id: string; full_name: string | null }[]
      }
      // The parent dashboard's only way to create a link: it repeats the exact
      // email lookup and writes the row server-side, so `student_id` never comes
      // from the browser (supabase/migrations/20261030120000_security_hardening_r2.sql).
      link_student_by_email: {
        Args: { p_email: string }
        Returns: string | null
      }
      approve_paper_candidate: { Args: { p_check_id: string }; Returns: Json }
      dismiss_paper_candidate: { Args: { p_check_id: string }; Returns: Json }
      resolve_paper_link: { Args: { p_check_id: string }; Returns: Json }
      // Admin-only content health: damaged rows recomputed live from the tables
      // (supabase/migrations/20261008150000_content_integrity_report.sql).
      set_content_status: {
        Args: { _entity: string; _id: string; _to: Database["public"]["Enums"]["content_status"]; _note?: string | null }
        Returns: Database["public"]["Enums"]["content_status"]
      }
      restore_content_version: {
        Args: { _version_id: string }
        Returns: string
      }
      content_integrity_findings: {
        Args: Record<string, never>
        Returns: {
          category: string
          detail: string
          field: string | null
          label: string | null
          row_id: string
          severity: string
          snippet: string | null
          table_name: string
        }[]
      }
      // Admin-only security signals: signups per hour, the accounts spending
      // throttled budgets, grading volume, suppressions and privileged actions
      // (supabase/migrations/20261103122000_security_signals.sql).
      security_signals: {
        Args: Record<string, never>
        Returns: {
          section: string
          label: string
          detail: string | null
          metric: number
          severity: string
        }[]
      }
      // Admin-only AI marker quota counts for the current Gemini day
      // (supabase/migrations/20261014120000_ai_marker_quota.sql).
      ai_marker_quota_today: {
        Args: Record<string, never>
        Returns: {
          marked_today: number
          refusals_today: number
          last_refusal_at: string | null
          window_start: string
        }[]
      }
      // The boards' own subtopic lists against our topics, admin-gated
      // (supabase/migrations/20261009180000_syllabus_coverage.sql and …190000).
      syllabus_coverage: {
        Args: Record<string, never>
        Returns: {
          a_star_ready: boolean
          area: string | null
          board: string
          code: string
          exam_tier_questions: number
          level: string
          mapped: boolean
          spec_code: string
          subject_slug: string | null
          technique_materials: number
          tier: string
          title: string
          topic_materials: number
          topic_name: string | null
          topic_note_chars: number
          topic_questions: number
          topic_ready: boolean
          topic_slug: string | null
          // How many questions name THIS statement (migration 20261009220000).
          // The gap between it and topic_questions is the whole point: a topic
          // whose questions all sit on one of its four statements used to look
          // fully covered.
          statement_questions: number
        }[]
      }
      // Per-objective mastery for the caller (supabase/migrations/20261009170000).
      // Security invoker over practice_attempts, so it cannot report anybody
      // else's progress, and no uid parameter — that is the shape that would
      // turn a progress function into an enumeration oracle.
      topic_objective_mastery: {
        Args: { _topic_id: string }
        Returns: {
          attempted: number
          checks: number
          code: string
          correct: number
          confidence: string
          confidence_rank: number
          days_with_evidence: number
          evidence_count: number
          objective_id: string
          sort_order: number
          state: string
          statement: string
        }[]
      }
      // The mastery loop (supabase/migrations/20261009200000): what the student
      // knows per objective, what to do next, and which checks to resurface.
      // All three report the caller's own state — security invoker, no uid
      // parameter — and are granted to authenticated only.
      my_objective_mastery: {
        Args: Record<string, never>
        Returns: {
          attempted: number
          checks: number
          code: string
          correct: number
          due_at: string | null
          last_reviewed_at: string | null
          level: string
          objective_id: string
          overdue: boolean
          sort_order: number
          stage: number
          state: string
          statement: string
          subject_slug: string
          topic_id: string
          topic_name: string
          topic_slug: string
          evidence_count: number
          spaced_correct_checks: number
          days_with_evidence: number
          first_evidence_at: string | null
          last_evidence_at: string | null
          delayed_correct: number
          confidence: string
          confidence_rank: number
        }[]
      }
      my_next_objective: {
        Args: Record<string, never>
        Returns: {
          action: string
          attempted: number
          checks: number
          code: string
          correct: number
          due_at: string | null
          level: string
          objective_id: string
          overdue: boolean
          stage: number
          state: string
          statement: string
          subject_slug: string
          topic_id: string
          topic_name: string
          topic_slug: string
          confidence: string
          confidence_rank: number
          evidence_count: number
          days_with_evidence: number
        }[]
      }
      objective_review_questions: {
        Args: { _objective_id: string; _limit?: number }
        Returns: {
          attempts_count: number
          difficulty: string
          last_attempt_at: string | null
          last_correct: boolean | null
          next_due_at: string | null
          options: Json
          question_id: string
          question_text: string
          sort_order: number
          stage: number
          evidence_count: number
          last_evidence_at: string | null
        }[]
      }
      // The caller's own evidence rows for one objective. The RPC deliberately
      // never returns correct_option; the UI only needs the choice that was made
      // and whether it was right.
      my_objective_evidence: {
        Args: { _objective_id: string; _limit?: number }
        Returns: {
          question_id: string
          question_text: string
          difficulty: string | null
          source: string
          selected_option: number | null
          is_correct: boolean
          delayed: boolean
          legacy: boolean
          occurred_at: string
        }[]
      }
      browse_questions: {
        Args: {
          _ai_only?: boolean
          _difficulty?: string
          _exam_type?: string
          _limit?: number
          _offset?: number
          _search?: string
          _subject_level_id?: string
          _topic_id?: string
        }
        Returns: {
          attempts_count: number
          bookmarked: boolean
          difficulty: string
          exam_type: string
          id: string
          is_ai_generated: boolean
          last_correct: boolean
          options: Json
          question_text: string
          quiz_id: string
          quiz_title: string
          topic_id: string
          topic_name: string
          /** Mapped specification statement, when the question carries one. */
          statement_id: string | null
          statement_code: string | null
          statement_title: string | null
          statement_years: string | null
        }[]
      }
      admin_question_bank: {
        Args: { _limit?: number }
        Returns: Database["public"]["Tables"]["questions"]["Row"][]
      }
      admin_quiz_questions: {
        Args: { _quiz_id: string }
        Returns: Database["public"]["Tables"]["questions"]["Row"][]
      }
      check_practice_answer: {
        Args: { _question_id: string; _selected: number }
        Returns: Json
      }
      get_email_for_login: { Args: { _identifier: string }; Returns: string }
      get_practice_questions: {
        Args: { _limit?: number; _topic_id: string }
        Returns: {
          id: string
          options: Json
          question_text: string
          quiz_id: string
        }[]
      }
      get_practice_summary: {
        Args: never
        Returns: {
          answered: number
          attempts: number
          correct: number
          last_attempt_at: string
          topic_id: string
          topic_name: string
          total_questions: number
        }[]
      }
      get_profile_id: { Args: { _user_id: string }; Returns: string }
      get_review_questions: {
        Args: { _limit?: number; _mode?: string; _subject_level_id?: string }
        Returns: {
          attempts_count: number
          bookmarked: boolean
          difficulty: string
          id: string
          last_attempt_at: string
          last_correct: boolean
          options: Json
          question_text: string
          quiz_id: string
          quiz_title: string
          topic_id: string
          topic_name: string
        }[]
      }
      get_student_questions: {
        Args: { _quiz_id: string }
        Returns: {
          id: string
          options: Json
          question_text: string
          quiz_id: string
          sort_order: number
        }[]
      }
      get_subject_progress: {
        Args: never
        Returns: {
          ai_questions_answered: number
          ai_questions_correct: number
          ai_questions_total: number
          bookmarked_questions: number
          incorrect_questions: number
          lessons_completed: number
          lessons_total: number
          level: Database["public"]["Enums"]["subject_level"]
          materials_bookmarked: number
          materials_total: number
          quiz_attempts: number
          quiz_avg_score: number
          subject_color: string
          subject_icon: string
          subject_id: string
          subject_level_id: string
          subject_name: string
          subject_slug: string
          topics_count: number
        }[]
      }
      grade_quiz: {
        Args: {
          _answers: Json
          _quiz_id: string
          _submission_file_url?: string
        }
        Returns: Json
      }
      // Every quiz of one submission in a single call, so marking is atomic.
      grade_quizzes: {
        Args: {
          _answers: Json
          _quiz_ids: string[]
          _submission_file_url?: string
        }
        Returns: Json
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      my_xp_summary: {
        Args: Record<string, never>
        Returns: Json
      }
      // "Still here." Moves the caller's active focus session activity clock
      // forward; { ok: false } when there is no active session.
      heartbeat_study_session: {
        Args: Record<string, never>
        Returns: Json
      }
      // Document bodies are not readable columns (`20261103130000`): these four
      // readers are the only way to one, and each decides entitlement in SQL.
      lesson_bodies: {
        Args: { _ids: string[] }
        Returns: { id: string; content: string | null }[]
      }
      note_bodies: {
        Args: { _ids: string[] }
        Returns: { id: string; content: string | null }[]
      }
      note_body_presence: {
        Args: { _ids: string[] }
        Returns: { id: string; has_body: boolean }[]
      }
      search_note_ids: {
        Args: { _term: string; _level_ids?: string[] }
        Returns: string[]
      }
      quiz_files: {
        Args: { _quiz_id: string }
        Returns: { exam_file_url: string | null; correction_file_url: string | null }[]
      }
      my_wins: {
        Args: { _days?: number }
        Returns: Json
      }
      // PDPL right of access / portability: one machine-readable copy of
      // everything the caller's own account holds. No arguments by design — the
      // function reads auth.uid(), so it cannot be pointed at another account.
      export_my_data: { Args: Record<string, never>; Returns: Json }
      my_study_prefs: {
        Args: Record<string, never>
        Returns: Json
      }
      set_study_prefs: { Args: { _patch: Json }; Returns: Json }
      start_study_session: { Args: { _minutes?: number }; Returns: Json }
      resume_study_session: { Args: { _session_id: string }; Returns: Json }
      finish_study_session: {
        Args: { _session_id: string; _completed?: boolean }
        Returns: Json
      }
      is_linked_parent: {
        Args: { _parent_auth_id: string; _student_auth_id: string }
        Returns: boolean
      }
      record_paper_attempt: {
        Args: {
          p_corrected_papers?: Json
          p_duration_seconds?: number
          p_paper_id: string
          p_paper_number?: string
          p_paper_title: string
          p_score: number
          p_session?: string
          p_time_limit_seconds?: number
          p_total_marks: number
          p_year?: number
        }
        Returns: Json
      }
      register_login_lookup: {
        Args: { _client_key: string; _max?: number; _window_seconds?: number }
        Returns: boolean
      }
      restore_content_revision: { Args: { p_revision_id: string }; Returns: undefined }
      get_free_preview: {
        Args: { _subject_level_id?: string }
        Returns: {
          item_id: string
          item_type: string
          topic_id: string | null
          topic_name: string | null
          title: string
          is_published: boolean
          is_ai_generated: boolean
          created_at: string
        }[]
      }
      get_dashboard_counts: {
        Args: { _level_ids?: string[] | null }
        Returns: {
          lessons_done: number
          lessons_total: number
          materials_total: number
          notes_done: number
          notes_total: number
          questions_total: number
          quizzes_total: number
          topics_total: number
        }[]
      }
    }
    Enums: {
      app_role:
        | "admin"
        | "student"
        | "parent"
        | "teacher"
        | "content_editor"
        | "content_reviewer"
      content_status:
        | "draft"
        | "under_review"
        | "approved"
        | "published"
        | "unpublished"
        | "archived"
      subject_level: "OL" | "AS" | "A2" | "IGCSE" | "GCSE" | "A_LEVEL"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "student", "parent", "teacher", "content_editor", "content_reviewer"],
      content_status: ["draft", "under_review", "approved", "published", "unpublished", "archived"],
      subject_level: ["OL", "AS", "A2", "IGCSE"],
    },
  },
} as const
