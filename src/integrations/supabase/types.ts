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
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      bookings: {
        Row: {
          booking_for_someone_else: boolean
          created_at: string
          distance_miles: number | null
          dropoff: string
          email_error: string | null
          emails_sent: boolean
          estimated_price_gbp: number | null
          flight_number: string | null
          guest_name: string | null
          guest_phone: string | null
          id: string
          luggage: number
          notes: string | null
          passenger_email: string
          passenger_name: string
          passenger_phone: string
          passengers: number
          pickup: string
          pickup_date: string
          pickup_time: string
          return_date: string | null
          return_time: string | null
          status: string
          stops: Json
          trip_type: string
          vehicle: string
        }
        Insert: {
          booking_for_someone_else?: boolean
          created_at?: string
          distance_miles?: number | null
          dropoff: string
          email_error?: string | null
          emails_sent?: boolean
          estimated_price_gbp?: number | null
          flight_number?: string | null
          guest_name?: string | null
          guest_phone?: string | null
          id?: string
          luggage: number
          notes?: string | null
          passenger_email: string
          passenger_name: string
          passenger_phone: string
          passengers: number
          pickup: string
          pickup_date: string
          pickup_time: string
          return_date?: string | null
          return_time?: string | null
          status?: string
          stops?: Json
          trip_type: string
          vehicle: string
        }
        Update: {
          booking_for_someone_else?: boolean
          created_at?: string
          distance_miles?: number | null
          dropoff?: string
          email_error?: string | null
          emails_sent?: boolean
          estimated_price_gbp?: number | null
          flight_number?: string | null
          guest_name?: string | null
          guest_phone?: string | null
          id?: string
          luggage?: number
          notes?: string | null
          passenger_email?: string
          passenger_name?: string
          passenger_phone?: string
          passengers?: number
          pickup?: string
          pickup_date?: string
          pickup_time?: string
          return_date?: string | null
          return_time?: string | null
          status?: string
          stops?: Json
          trip_type?: string
          vehicle?: string
        }
        Relationships: []
      }
      contact_messages: {
        Row: {
          created_at: string
          email: string
          id: string
          message: string
          name: string
          phone: string | null
          status: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
          phone?: string | null
          status?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
          phone?: string | null
          status?: string
        }
        Relationships: []
      }
      partial_bookings: {
        Row: {
          booking_for_someone_else: boolean
          client_token: string
          completed: boolean
          created_at: string
          distance_miles: number | null
          dropoff: string | null
          estimated_price_gbp: number | null
          flight_number: string | null
          guest_name: string | null
          guest_phone: string | null
          id: string
          last_step: number
          luggage: number | null
          notes: string | null
          notified: boolean
          passenger_email: string | null
          passenger_name: string | null
          passenger_phone: string | null
          passengers: number | null
          pickup: string | null
          pickup_date: string | null
          pickup_time: string | null
          return_date: string | null
          return_time: string | null
          stops: Json
          trip_type: string | null
          updated_at: string
          vehicle: string | null
        }
        Insert: {
          booking_for_someone_else?: boolean
          client_token: string
          completed?: boolean
          created_at?: string
          distance_miles?: number | null
          dropoff?: string | null
          estimated_price_gbp?: number | null
          flight_number?: string | null
          guest_name?: string | null
          guest_phone?: string | null
          id?: string
          last_step?: number
          luggage?: number | null
          notes?: string | null
          notified?: boolean
          passenger_email?: string | null
          passenger_name?: string | null
          passenger_phone?: string | null
          passengers?: number | null
          pickup?: string | null
          pickup_date?: string | null
          pickup_time?: string | null
          return_date?: string | null
          return_time?: string | null
          stops?: Json
          trip_type?: string | null
          updated_at?: string
          vehicle?: string | null
        }
        Update: {
          booking_for_someone_else?: boolean
          client_token?: string
          completed?: boolean
          created_at?: string
          distance_miles?: number | null
          dropoff?: string | null
          estimated_price_gbp?: number | null
          flight_number?: string | null
          guest_name?: string | null
          guest_phone?: string | null
          id?: string
          last_step?: number
          luggage?: number | null
          notes?: string | null
          notified?: boolean
          passenger_email?: string | null
          passenger_name?: string | null
          passenger_phone?: string | null
          passengers?: number | null
          pickup?: string | null
          pickup_date?: string | null
          pickup_time?: string | null
          return_date?: string | null
          return_time?: string | null
          stops?: Json
          trip_type?: string | null
          updated_at?: string
          vehicle?: string | null
        }
        Relationships: []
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
