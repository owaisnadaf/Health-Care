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
    PostgrestVersion: "13.0.4"
  }
  public: {
    Tables: {
      appointments: {
        Row: {
          appointment_date: string
          appointment_type: string | null
          consultation_fee: number | null
          created_at: string
          duration_minutes: number
          id: string
          notes: string | null
          patient_id: string
          practitioner_id: string
          status: string | null
          updated_at: string
        }
        Insert: {
          appointment_date: string
          appointment_type?: string | null
          consultation_fee?: number | null
          created_at?: string
          duration_minutes?: number
          id?: string
          notes?: string | null
          patient_id: string
          practitioner_id: string
          status?: string | null
          updated_at?: string
        }
        Update: {
          appointment_date?: string
          appointment_type?: string | null
          consultation_fee?: number | null
          created_at?: string
          duration_minutes?: number
          id?: string
          notes?: string | null
          patient_id?: string
          practitioner_id?: string
          status?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "appointments_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_practitioner_id_fkey"
            columns: ["practitioner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      diet_plans: {
        Row: {
          created_at: string
          description: string | null
          duration_days: number | null
          end_date: string | null
          goals: string | null
          guidelines: string | null
          id: string
          is_active: boolean | null
          patient_id: string
          plan_name: string
          practitioner_id: string
          primary_dosha: string | null
          restrictions: string | null
          start_date: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          duration_days?: number | null
          end_date?: string | null
          goals?: string | null
          guidelines?: string | null
          id?: string
          is_active?: boolean | null
          patient_id: string
          plan_name: string
          practitioner_id: string
          primary_dosha?: string | null
          restrictions?: string | null
          start_date?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          duration_days?: number | null
          end_date?: string | null
          goals?: string | null
          guidelines?: string | null
          id?: string
          is_active?: boolean | null
          patient_id?: string
          plan_name?: string
          practitioner_id?: string
          primary_dosha?: string | null
          restrictions?: string | null
          start_date?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "diet_plans_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "diet_plans_practitioner_id_fkey"
            columns: ["practitioner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      foods: {
        Row: {
          calories: number | null
          carbs: number | null
          category: string | null
          created_at: string
          fat: number | null
          fiber: number | null
          id: string
          name: string
          protein: number | null
          serving_size: string | null
          updated_at: string
        }
        Insert: {
          calories?: number | null
          carbs?: number | null
          category?: string | null
          created_at?: string
          fat?: number | null
          fiber?: number | null
          id?: string
          name: string
          protein?: number | null
          serving_size?: string | null
          updated_at?: string
        }
        Update: {
          calories?: number | null
          carbs?: number | null
          category?: string | null
          created_at?: string
          fat?: number | null
          fiber?: number | null
          id?: string
          name?: string
          protein?: number | null
          serving_size?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      meal_plans: {
        Row: {
          ayurvedic_properties: string | null
          calories: number | null
          created_at: string
          day_number: number
          diet_plan_id: string
          id: string
          ingredients: string | null
          meal_name: string
          meal_type: string
          preparation_method: string | null
          quantity: string | null
          timing: string | null
        }
        Insert: {
          ayurvedic_properties?: string | null
          calories?: number | null
          created_at?: string
          day_number: number
          diet_plan_id: string
          id?: string
          ingredients?: string | null
          meal_name: string
          meal_type: string
          preparation_method?: string | null
          quantity?: string | null
          timing?: string | null
        }
        Update: {
          ayurvedic_properties?: string | null
          calories?: number | null
          created_at?: string
          day_number?: number
          diet_plan_id?: string
          id?: string
          ingredients?: string | null
          meal_name?: string
          meal_type?: string
          preparation_method?: string | null
          quantity?: string | null
          timing?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "meal_plans_diet_plan_id_fkey"
            columns: ["diet_plan_id"]
            isOneToOne: false
            referencedRelation: "diet_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      patient_assessments: {
        Row: {
          assessment_date: string
          created_at: string
          current_symptoms: string | null
          digestion_quality: number | null
          dosha_balance_notes: string | null
          energy_levels: number | null
          id: string
          next_assessment_date: string | null
          patient_id: string
          practitioner_id: string
          pulse_reading: string | null
          recommendations: string | null
          skin_condition: string | null
          sleep_quality: number | null
          stress_levels: number | null
          tongue_examination: string | null
          updated_at: string
        }
        Insert: {
          assessment_date: string
          created_at?: string
          current_symptoms?: string | null
          digestion_quality?: number | null
          dosha_balance_notes?: string | null
          energy_levels?: number | null
          id?: string
          next_assessment_date?: string | null
          patient_id: string
          practitioner_id: string
          pulse_reading?: string | null
          recommendations?: string | null
          skin_condition?: string | null
          sleep_quality?: number | null
          stress_levels?: number | null
          tongue_examination?: string | null
          updated_at?: string
        }
        Update: {
          assessment_date?: string
          created_at?: string
          current_symptoms?: string | null
          digestion_quality?: number | null
          dosha_balance_notes?: string | null
          energy_levels?: number | null
          id?: string
          next_assessment_date?: string | null
          patient_id?: string
          practitioner_id?: string
          pulse_reading?: string | null
          recommendations?: string | null
          skin_condition?: string | null
          sleep_quality?: number | null
          stress_levels?: number | null
          tongue_examination?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "patient_assessments_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "patient_assessments_practitioner_id_fkey"
            columns: ["practitioner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      patients: {
        Row: {
          activity_level: string | null
          allergies: string | null
          blood_type: string | null
          created_at: string
          current_medications: string | null
          date_of_birth: string | null
          dietary_preferences: string | null
          dosha_assessment_date: string | null
          email: string | null
          full_name: string
          gender: string | null
          height_cm: number | null
          id: string
          lifestyle_notes: string | null
          medical_history: string | null
          phone: string | null
          practitioner_id: string
          primary_dosha: string | null
          secondary_dosha: string | null
          updated_at: string
          weight_kg: number | null
        }
        Insert: {
          activity_level?: string | null
          allergies?: string | null
          blood_type?: string | null
          created_at?: string
          current_medications?: string | null
          date_of_birth?: string | null
          dietary_preferences?: string | null
          dosha_assessment_date?: string | null
          email?: string | null
          full_name: string
          gender?: string | null
          height_cm?: number | null
          id?: string
          lifestyle_notes?: string | null
          medical_history?: string | null
          phone?: string | null
          practitioner_id: string
          primary_dosha?: string | null
          secondary_dosha?: string | null
          updated_at?: string
          weight_kg?: number | null
        }
        Update: {
          activity_level?: string | null
          allergies?: string | null
          blood_type?: string | null
          created_at?: string
          current_medications?: string | null
          date_of_birth?: string | null
          dietary_preferences?: string | null
          dosha_assessment_date?: string | null
          email?: string | null
          full_name?: string
          gender?: string | null
          height_cm?: number | null
          id?: string
          lifestyle_notes?: string | null
          medical_history?: string | null
          phone?: string | null
          practitioner_id?: string
          primary_dosha?: string | null
          secondary_dosha?: string | null
          updated_at?: string
          weight_kg?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "patients_practitioner_id_fkey"
            columns: ["practitioner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          address: string | null
          avatar_url: string | null
          bio: string | null
          created_at: string
          email: string
          full_name: string
          id: string
          license_number: string | null
          phone: string | null
          practice_name: string | null
          specialization: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          address?: string | null
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          email: string
          full_name: string
          id?: string
          license_number?: string | null
          phone?: string | null
          practice_name?: string | null
          specialization?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          address?: string | null
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          license_number?: string | null
          phone?: string | null
          practice_name?: string | null
          specialization?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      progress_tracking: {
        Row: {
          adherence_percentage: number | null
          body_fat_percentage: number | null
          created_at: string
          diet_plan_id: string | null
          digestion_score: number | null
          energy_levels: number | null
          id: string
          notes: string | null
          patient_id: string
          photos: string[] | null
          sleep_hours: number | null
          stress_levels: number | null
          symptom_severity: number | null
          tracking_date: string
          weight_kg: number | null
        }
        Insert: {
          adherence_percentage?: number | null
          body_fat_percentage?: number | null
          created_at?: string
          diet_plan_id?: string | null
          digestion_score?: number | null
          energy_levels?: number | null
          id?: string
          notes?: string | null
          patient_id: string
          photos?: string[] | null
          sleep_hours?: number | null
          stress_levels?: number | null
          symptom_severity?: number | null
          tracking_date: string
          weight_kg?: number | null
        }
        Update: {
          adherence_percentage?: number | null
          body_fat_percentage?: number | null
          created_at?: string
          diet_plan_id?: string | null
          digestion_score?: number | null
          energy_levels?: number | null
          id?: string
          notes?: string | null
          patient_id?: string
          photos?: string[] | null
          sleep_hours?: number | null
          stress_levels?: number | null
          symptom_severity?: number | null
          tracking_date?: string
          weight_kg?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "progress_tracking_diet_plan_id_fkey"
            columns: ["diet_plan_id"]
            isOneToOne: false
            referencedRelation: "diet_plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "progress_tracking_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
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
    Enums: {},
  },
} as const
