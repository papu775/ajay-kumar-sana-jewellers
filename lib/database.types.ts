
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  
  "graphql_public": {
          Tables: {
            [_ in never]: never
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "graphql":
{ Args: { "extensions"?: Json,"operationName"?: string,"query"?: string,"variables"?: Json }; Returns: Json
                           }
          }
          Enums: {
            [_ in never]: never
          }
          CompositeTypes: {
            [_ in never]: never
          }
        },"public": {
          Tables: {
            "about_settings": {
                  Row: {
                    "cta_description_bn": string | null,"cta_description_en": string | null,"cta_title_bn": string | null,"cta_title_en": string | null,"description_bn": string,"description_en": string | null,"eyebrow_bn": string,"eyebrow_en": string | null,"id": number,"image_alt_bn": string | null,"image_alt_en": string | null,"image_url": string,"journey": NonNullable<Json>,"journey_subtitle_bn": string | null,"journey_subtitle_en": string | null,"journey_title_bn": string | null,"journey_title_en": string | null,"stat1_label_bn": string | null,"stat1_label_en": string | null,"stat1_value_bn": string | null,"stat1_value_en": string | null,"stat2_label_bn": string | null,"stat2_label_en": string | null,"stat2_value_bn": string | null,"stat2_value_en": string | null,"story_heading_bn": string,"story_heading_en": string,"story_p1_bn": string,"story_p1_en": string | null,"story_p2_bn": string,"story_p2_en": string | null,"story_p3_bn": string,"story_p3_en": string | null,"title_bn": string,"title_en": string | null,"updated_at": string,"values": NonNullable<Json>,"values_subtitle_bn": string | null,"values_subtitle_en": string | null,"values_title_bn": string | null,"values_title_en": string | null,"years_badge_bn": string,"years_badge_en": string,"years_label_bn": string,"years_label_en": string
                  }
                  ComputedFields: never
                  Insert: {
                    "cta_description_bn"?: string | null,"cta_description_en"?: string | null,"cta_title_bn"?: string | null,"cta_title_en"?: string | null,"description_bn"?: string,"description_en"?: string | null,"eyebrow_bn"?: string,"eyebrow_en"?: string | null,"id"?: number,"image_alt_bn"?: string | null,"image_alt_en"?: string | null,"image_url"?: string,"journey"?: NonNullable<Json>,"journey_subtitle_bn"?: string | null,"journey_subtitle_en"?: string | null,"journey_title_bn"?: string | null,"journey_title_en"?: string | null,"stat1_label_bn"?: string | null,"stat1_label_en"?: string | null,"stat1_value_bn"?: string | null,"stat1_value_en"?: string | null,"stat2_label_bn"?: string | null,"stat2_label_en"?: string | null,"stat2_value_bn"?: string | null,"stat2_value_en"?: string | null,"story_heading_bn"?: string,"story_heading_en"?: string,"story_p1_bn"?: string,"story_p1_en"?: string | null,"story_p2_bn"?: string,"story_p2_en"?: string | null,"story_p3_bn"?: string,"story_p3_en"?: string | null,"title_bn"?: string,"title_en"?: string | null,"updated_at"?: string,"values"?: NonNullable<Json>,"values_subtitle_bn"?: string | null,"values_subtitle_en"?: string | null,"values_title_bn"?: string | null,"values_title_en"?: string | null,"years_badge_bn"?: string,"years_badge_en"?: string,"years_label_bn"?: string,"years_label_en"?: string
                  }
                  Update: {
                    "cta_description_bn"?: string | null,"cta_description_en"?: string | null,"cta_title_bn"?: string | null,"cta_title_en"?: string | null,"description_bn"?: string,"description_en"?: string | null,"eyebrow_bn"?: string,"eyebrow_en"?: string | null,"id"?: number,"image_alt_bn"?: string | null,"image_alt_en"?: string | null,"image_url"?: string,"journey"?: NonNullable<Json>,"journey_subtitle_bn"?: string | null,"journey_subtitle_en"?: string | null,"journey_title_bn"?: string | null,"journey_title_en"?: string | null,"stat1_label_bn"?: string | null,"stat1_label_en"?: string | null,"stat1_value_bn"?: string | null,"stat1_value_en"?: string | null,"stat2_label_bn"?: string | null,"stat2_label_en"?: string | null,"stat2_value_bn"?: string | null,"stat2_value_en"?: string | null,"story_heading_bn"?: string,"story_heading_en"?: string,"story_p1_bn"?: string,"story_p1_en"?: string | null,"story_p2_bn"?: string,"story_p2_en"?: string | null,"story_p3_bn"?: string,"story_p3_en"?: string | null,"title_bn"?: string,"title_en"?: string | null,"updated_at"?: string,"values"?: NonNullable<Json>,"values_subtitle_bn"?: string | null,"values_subtitle_en"?: string | null,"values_title_bn"?: string | null,"values_title_en"?: string | null,"years_badge_bn"?: string,"years_badge_en"?: string,"years_label_bn"?: string,"years_label_en"?: string
                  }
                  Relationships: [
                    
                  ]
                },"categories": {
                  Row: {
                    "created_at": string | null,"display_order": number | null,"id": string,"is_active": boolean | null,"name": string,"name_en": string | null,"slug": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string | null,"display_order"?: number | null,"id"?: string,"is_active"?: boolean | null,"name": string,"name_en"?: string | null,"slug": string
                  }
                  Update: {
                    "created_at"?: string | null,"display_order"?: number | null,"id"?: string,"is_active"?: boolean | null,"name"?: string,"name_en"?: string | null,"slug"?: string
                  }
                  Relationships: [
                    
                  ]
                },"cms_pages": {
                  Row: {
                    "content_bn": string,"content_en": string | null,"created_at": string,"display_order": number,"id": string,"is_published": boolean,"meta_description_bn": string | null,"meta_description_en": string | null,"show_in_footer": boolean,"slug": string,"title_bn": string,"title_en": string | null,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "content_bn"?: string,"content_en"?: string | null,"created_at"?: string,"display_order"?: number,"id"?: string,"is_published"?: boolean,"meta_description_bn"?: string | null,"meta_description_en"?: string | null,"show_in_footer"?: boolean,"slug": string,"title_bn": string,"title_en"?: string | null,"updated_at"?: string
                  }
                  Update: {
                    "content_bn"?: string,"content_en"?: string | null,"created_at"?: string,"display_order"?: number,"id"?: string,"is_published"?: boolean,"meta_description_bn"?: string | null,"meta_description_en"?: string | null,"show_in_footer"?: boolean,"slug"?: string,"title_bn"?: string,"title_en"?: string | null,"updated_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"faqs": {
                  Row: {
                    "answer_bn": string,"answer_en": string | null,"created_at": string,"display_order": number,"id": string,"is_active": boolean,"question_bn": string,"question_en": string | null,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "answer_bn": string,"answer_en"?: string | null,"created_at"?: string,"display_order"?: number,"id"?: string,"is_active"?: boolean,"question_bn": string,"question_en"?: string | null,"updated_at"?: string
                  }
                  Update: {
                    "answer_bn"?: string,"answer_en"?: string | null,"created_at"?: string,"display_order"?: number,"id"?: string,"is_active"?: boolean,"question_bn"?: string,"question_en"?: string | null,"updated_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"hero_slides": {
                  Row: {
                    "badge_bn": string | null,"badge_en": string | null,"created_at": string | null,"cta_label_bn": string | null,"cta_label_en": string | null,"description_bn": string | null,"description_en": string | null,"display_order": number,"eyebrow_bn": string | null,"eyebrow_en": string | null,"href": string,"id": string,"image_url": string,"is_active": boolean,"tagline_bn": string | null,"tagline_en": string | null,"title1_bn": string,"title1_en": string | null,"title2_bn": string | null,"title2_en": string | null,"updated_at": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "badge_bn"?: string | null,"badge_en"?: string | null,"created_at"?: string | null,"cta_label_bn"?: string | null,"cta_label_en"?: string | null,"description_bn"?: string | null,"description_en"?: string | null,"display_order"?: number,"eyebrow_bn"?: string | null,"eyebrow_en"?: string | null,"href"?: string,"id"?: string,"image_url": string,"is_active"?: boolean,"tagline_bn"?: string | null,"tagline_en"?: string | null,"title1_bn": string,"title1_en"?: string | null,"title2_bn"?: string | null,"title2_en"?: string | null,"updated_at"?: string | null
                  }
                  Update: {
                    "badge_bn"?: string | null,"badge_en"?: string | null,"created_at"?: string | null,"cta_label_bn"?: string | null,"cta_label_en"?: string | null,"description_bn"?: string | null,"description_en"?: string | null,"display_order"?: number,"eyebrow_bn"?: string | null,"eyebrow_en"?: string | null,"href"?: string,"id"?: string,"image_url"?: string,"is_active"?: boolean,"tagline_bn"?: string | null,"tagline_en"?: string | null,"title1_bn"?: string,"title1_en"?: string | null,"title2_bn"?: string | null,"title2_en"?: string | null,"updated_at"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"offers": {
                  Row: {
                    "created_at": string | null,"description_bn": string | null,"description_en": string | null,"display_order": number,"href": string | null,"id": string,"image_url": string | null,"is_active": boolean,"title_bn": string,"title_en": string | null,"updated_at": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string | null,"description_bn"?: string | null,"description_en"?: string | null,"display_order"?: number,"href"?: string | null,"id"?: string,"image_url"?: string | null,"is_active"?: boolean,"title_bn": string,"title_en"?: string | null,"updated_at"?: string | null
                  }
                  Update: {
                    "created_at"?: string | null,"description_bn"?: string | null,"description_en"?: string | null,"display_order"?: number,"href"?: string | null,"id"?: string,"image_url"?: string | null,"is_active"?: boolean,"title_bn"?: string,"title_en"?: string | null,"updated_at"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"product_images": {
                  Row: {
                    "created_at": string | null,"display_order": number,"id": string,"image_url": string,"product_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string | null,"display_order"?: number,"id"?: string,"image_url": string,"product_id": string
                  }
                  Update: {
                    "created_at"?: string | null,"display_order"?: number,"id"?: string,"image_url"?: string,"product_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "product_images_product_id_fkey"
      columns: ["product_id"]
isOneToOne: false
      referencedRelation: "products"
      referencedColumns: ["id"]
    }
                  ]
                },"products": {
                  Row: {
                    "category_id": string | null,"code": string,"created_at": string | null,"description": string | null,"description_en": string | null,"id": string,"image_url": string,"is_available": boolean | null,"is_featured": boolean | null,"price_note": string | null,"price_note_en": string | null,"title": string,"title_en": string | null,"weight_or_spec": string | null,"weight_or_spec_en": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "category_id"?: string | null,"code": string,"created_at"?: string | null,"description"?: string | null,"description_en"?: string | null,"id"?: string,"image_url": string,"is_available"?: boolean | null,"is_featured"?: boolean | null,"price_note"?: string | null,"price_note_en"?: string | null,"title": string,"title_en"?: string | null,"weight_or_spec"?: string | null,"weight_or_spec_en"?: string | null
                  }
                  Update: {
                    "category_id"?: string | null,"code"?: string,"created_at"?: string | null,"description"?: string | null,"description_en"?: string | null,"id"?: string,"image_url"?: string,"is_available"?: boolean | null,"is_featured"?: boolean | null,"price_note"?: string | null,"price_note_en"?: string | null,"title"?: string,"title_en"?: string | null,"weight_or_spec"?: string | null,"weight_or_spec_en"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "products_category_id_fkey"
      columns: ["category_id"]
isOneToOne: false
      referencedRelation: "categories"
      referencedColumns: ["id"]
    }
                  ]
                },"store_settings": {
                  Row: {
                    "address": string | null,"header_nav": Json | null,"id": number,"logo_url": string | null,"offer_text": string | null,"opening_hours": string | null,"store_name": string,"updated_at": string | null,"whatsapp_number": string,"show_gold_rates": boolean | null,"gold_rates": Json | null,"show_reviews": boolean | null,"contact_settings": Json | null
                  }
                  ComputedFields: never
                  Insert: {
                    "address"?: string | null,"header_nav"?: Json | null,"id"?: number,"logo_url"?: string | null,"offer_text"?: string | null,"opening_hours"?: string | null,"store_name"?: string,"updated_at"?: string | null,"whatsapp_number"?: string,"show_gold_rates"?: boolean | null,"gold_rates"?: Json | null,"show_reviews"?: boolean | null,"contact_settings"?: Json | null
                  }
                  Update: {
                    "address"?: string | null,"header_nav"?: Json | null,"id"?: number,"logo_url"?: string | null,"offer_text"?: string | null,"opening_hours"?: string | null,"store_name"?: string,"updated_at"?: string | null,"whatsapp_number"?: string,"show_gold_rates"?: boolean | null,"gold_rates"?: Json | null,"show_reviews"?: boolean | null,"contact_settings"?: Json | null
                  }
                  Relationships: [
                    
                  ]
                },"customer_reviews": {
                  Row: {
                    "id": string,"name": string,"location": string | null,"purchase": string | null,"rating": number,"comment": string,"is_approved": boolean,"created_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "id"?: string,"name": string,"location"?: string | null,"purchase"?: string | null,"rating": number,"comment": string,"is_approved"?: boolean,"created_at"?: string
                  }
                  Update: {
                    "id"?: string,"name"?: string,"location"?: string | null,"purchase"?: string | null,"rating"?: number,"comment"?: string,"is_approved"?: boolean,"created_at"?: string
                  }
                  Relationships: [
                    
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

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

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
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
  ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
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
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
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
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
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
    : never = never
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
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
    : never = never
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
  ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
  : never

export const Constants = {
  "graphql_public": {
          Enums: {
            
          }
        },"public": {
          Enums: {
            
          }
        }
} as const
