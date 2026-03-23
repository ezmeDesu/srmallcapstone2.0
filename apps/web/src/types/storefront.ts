export interface DigitalStorefront {
  id: string; // UUID
  shop_name: string; // Official business name
  unit_id: string; // Physical slot (e.g., "L1-105")
  is_open: boolean; // Real-time toggle
  description: string | null; // Rich text "About Us"
  logo_url: string | null; // URL from Supabase Storage
  gallery_urls: string[]; // Array of gallery image URLs
  createdAt?: Date;
  updatedAt?: Date;
}
