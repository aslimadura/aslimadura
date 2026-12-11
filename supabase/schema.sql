-- ============================================================================
-- ASLI MADURA — SUPABASE POSTGRESQL SCHEMA + ROW LEVEL SECURITY (RLS)
-- Jalankan seluruh skrip ini sekali di Supabase Dashboard > SQL Editor > New Query
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Helper trigger untuk memperbarui kolom updated_at otomatis
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- 1. Tabel Admin Resmi (isi dengan email/UID admin toko Anda)
CREATE TABLE IF NOT EXISTS public.admin_users (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Tabel Produk Katalog (termasuk harga promo & pengaturan affiliate per produk)
CREATE TABLE IF NOT EXISTS public.products (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  price INTEGER NOT NULL CHECK (price >= 0),
  original_price INTEGER CHECK (original_price IS NULL OR original_price >= 0),
  stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
  is_popular BOOLEAN NOT NULL DEFAULT FALSE,
  affiliate_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  affiliate_commission_rate NUMERIC(5,2) NOT NULL DEFAULT 10.00 CHECK (affiliate_commission_rate >= 0 AND affiliate_commission_rate <= 50),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  payload JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_products_category ON public.products (category);
CREATE INDEX IF NOT EXISTS idx_products_active ON public.products (is_active, is_popular);

DROP TRIGGER IF EXISTS trg_products_updated_at ON public.products;
CREATE TRIGGER trg_products_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 3. Tabel Pesanan (Orders)
CREATE TABLE IF NOT EXISTS public.orders (
  id TEXT PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_city TEXT NOT NULL,
  customer_address TEXT NOT NULL,
  courier TEXT NOT NULL,
  payment_method TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Menunggu Bayar',
  subtotal INTEGER NOT NULL CHECK (subtotal >= 0),
  discount INTEGER NOT NULL DEFAULT 0 CHECK (discount >= 0),
  shipping_cost INTEGER NOT NULL DEFAULT 0 CHECK (shipping_cost >= 0),
  total INTEGER NOT NULL CHECK (total >= 0),
  coupon_code TEXT,
  affiliate_code TEXT,
  affiliate_commission INTEGER NOT NULL DEFAULT 0 CHECK (affiliate_commission >= 0),
  items JSONB NOT NULL DEFAULT '[]'::jsonb,
  payload JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_orders_created_at ON public.orders (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_orders_affiliate_code ON public.orders (affiliate_code);

DROP TRIGGER IF EXISTS trg_orders_updated_at ON public.orders;
CREATE TRIGGER trg_orders_updated_at
  BEFORE UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 4. Tabel Kupon Promo
CREATE TABLE IF NOT EXISTS public.coupons (
  code TEXT PRIMARY KEY,
  description TEXT NOT NULL,
  discount_type TEXT NOT NULL CHECK (discount_type IN ('percent', 'fixed', 'shipping')),
  value INTEGER NOT NULL CHECK (value >= 0),
  min_subtotal INTEGER NOT NULL DEFAULT 0 CHECK (min_subtotal >= 0),
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Tabel Pengaturan Toko (Store Settings)
CREATE TABLE IF NOT EXISTS public.store_settings (
  id TEXT PRIMARY KEY DEFAULT 'default',
  store_name TEXT NOT NULL DEFAULT 'Asli Madura',
  whatsapp_admin TEXT NOT NULL DEFAULT '6281939293357',
  address TEXT NOT NULL DEFAULT 'Kabupaten Pamekasan, Provinsi Jawa Timur.',
  affiliate_commission_percent NUMERIC(5,2) NOT NULL DEFAULT 10.00,
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Tabel Mitra Affiliate
CREATE TABLE IF NOT EXISTS public.affiliates (
  uid TEXT PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  display_name TEXT NOT NULL,
  email TEXT NOT NULL,
  photo_url TEXT DEFAULT '',
  affiliate_code TEXT UNIQUE NOT NULL,
  commission_rate_percent NUMERIC(5,2) NOT NULL DEFAULT 10.00,
  total_clicks INTEGER NOT NULL DEFAULT 0 CHECK (total_clicks >= 0),
  total_conversions INTEGER NOT NULL DEFAULT 0 CHECK (total_conversions >= 0),
  pending_commission INTEGER NOT NULL DEFAULT 0 CHECK (pending_commission >= 0),
  paid_commission INTEGER NOT NULL DEFAULT 0 CHECK (paid_commission >= 0),
  bank_name TEXT DEFAULT '',
  bank_account_number TEXT DEFAULT '',
  bank_account_name TEXT DEFAULT '',
  payout_requested BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_affiliates_code ON public.affiliates (affiliate_code);

DROP TRIGGER IF EXISTS trg_affiliates_updated_at ON public.affiliates;
CREATE TRIGGER trg_affiliates_updated_at
  BEFORE UPDATE ON public.affiliates
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 7. Tabel Alamat Pengiriman Pengguna (Opsional & Privat per Pengguna)
CREATE TABLE IF NOT EXISTS public.user_shipping_profiles (
  user_uid TEXT PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  customer_name TEXT NOT NULL DEFAULT '',
  customer_phone TEXT NOT NULL DEFAULT '',
  customer_city TEXT NOT NULL DEFAULT '',
  customer_address TEXT NOT NULL DEFAULT '',
  preferred_courier TEXT NOT NULL DEFAULT 'J&T Express',
  preferred_payment_method TEXT NOT NULL DEFAULT 'QRIS Instan',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

DROP TRIGGER IF EXISTS trg_shipping_profiles_updated_at ON public.user_shipping_profiles;
CREATE TRIGGER trg_shipping_profiles_updated_at
  BEFORE UPDATE ON public.user_shipping_profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) — KEAMANAN PRODUKSI
-- ============================================================================

ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.coupons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.store_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.affiliates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_shipping_profiles ENABLE ROW LEVEL SECURITY;

-- Helper fungsi cek admin
CREATE OR REPLACE FUNCTION public.is_store_admin()
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_users
    WHERE user_id = auth.uid()
  );
$$;

-- Admin Users: hanya admin bisa melihat daftar admin
DROP POLICY IF EXISTS "admin_users_self_read" ON public.admin_users;
CREATE POLICY "admin_users_self_read" ON public.admin_users
  FOR SELECT USING (auth.uid() = user_id);

-- Products: publik dapat membaca produk aktif, hanya admin dapat mengelola
DROP POLICY IF EXISTS "products_public_read" ON public.products;
CREATE POLICY "products_public_read" ON public.products
  FOR SELECT USING (is_active = TRUE OR public.is_store_admin());

DROP POLICY IF EXISTS "products_admin_write" ON public.products;
CREATE POLICY "products_admin_write" ON public.products
  FOR ALL USING (public.is_store_admin())
  WITH CHECK (public.is_store_admin());

-- Coupons: publik dapat membaca kupon aktif, hanya admin dapat mengelola
DROP POLICY IF EXISTS "coupons_public_read" ON public.coupons;
CREATE POLICY "coupons_public_read" ON public.coupons
  FOR SELECT USING (active = TRUE OR public.is_store_admin());

DROP POLICY IF EXISTS "coupons_admin_write" ON public.coupons;
CREATE POLICY "coupons_admin_write" ON public.coupons
  FOR ALL USING (public.is_store_admin())
  WITH CHECK (public.is_store_admin());

-- Store Settings: publik dapat membaca, hanya admin dapat mengubah
DROP POLICY IF EXISTS "settings_public_read" ON public.store_settings;
CREATE POLICY "settings_public_read" ON public.store_settings
  FOR SELECT USING (TRUE);

DROP POLICY IF EXISTS "settings_admin_write" ON public.store_settings;
CREATE POLICY "settings_admin_write" ON public.store_settings
  FOR ALL USING (public.is_store_admin())
  WITH CHECK (public.is_store_admin());

-- Orders: pembeli dapat membuat pesanan, pemilik/admin dapat melihat & admin mengelola
DROP POLICY IF EXISTS "orders_insert_validated" ON public.orders;
CREATE POLICY "orders_insert_validated" ON public.orders
  FOR INSERT WITH CHECK (
    char_length(customer_name) >= 2
    AND char_length(customer_phone) >= 8
    AND total >= 0
  );

DROP POLICY IF EXISTS "orders_owner_or_admin_read" ON public.orders;
CREATE POLICY "orders_owner_or_admin_read" ON public.orders
  FOR SELECT USING (auth.uid() = user_id OR public.is_store_admin());

DROP POLICY IF EXISTS "orders_admin_update" ON public.orders;
CREATE POLICY "orders_admin_update" ON public.orders
  FOR UPDATE USING (public.is_store_admin())
  WITH CHECK (public.is_store_admin());

-- Affiliates: pemilik atau admin dapat melihat & mengubah profil affiliate sendiri
DROP POLICY IF EXISTS "affiliates_owner_or_admin_read" ON public.affiliates;
CREATE POLICY "affiliates_owner_or_admin_read" ON public.affiliates
  FOR SELECT USING (auth.uid() = user_id OR public.is_store_admin());

DROP POLICY IF EXISTS "affiliates_owner_upsert" ON public.affiliates;
CREATE POLICY "affiliates_owner_upsert" ON public.affiliates
  FOR ALL USING (auth.uid() = user_id OR public.is_store_admin())
  WITH CHECK (auth.uid() = user_id OR public.is_store_admin());

-- User Shipping Profiles: hanya pemilik data sendiri
DROP POLICY IF EXISTS "shipping_profiles_owner_all" ON public.user_shipping_profiles;
CREATE POLICY "shipping_profiles_owner_all" ON public.user_shipping_profiles
  FOR ALL USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);
