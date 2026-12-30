-- Kortea Phase 4 Schema: Plans ($0/$50/$150), Multi-Staff (/silla), Mi Tienda (products + promotions + appointment_products), Subscriptions Log, Blocked Phones, and Sponsored Banners

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  shop_id TEXT NOT NULL REFERENCES shops(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'STYLING',
  description TEXT,
  image_url TEXT,
  price_mxn REAL NOT NULL CHECK (price_mxn >= 0),
  cost_mxn REAL,
  track_inventory INTEGER NOT NULL DEFAULT 0,
  stock_qty INTEGER NOT NULL DEFAULT 0,
  low_stock_alert INTEGER NOT NULL DEFAULT 2,
  is_active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_products_shop ON products(shop_id, is_active);

CREATE TABLE IF NOT EXISTS promotions (
  id TEXT PRIMARY KEY,
  shop_id TEXT NOT NULL REFERENCES shops(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  service_id TEXT NOT NULL REFERENCES services(id) ON DELETE CASCADE,
  included_product_id TEXT REFERENCES products(id) ON DELETE SET NULL,
  regular_price_mxn REAL NOT NULL,
  promo_price_mxn REAL NOT NULL,
  valid_days TEXT,
  valid_until TEXT,
  is_active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_promotions_shop ON promotions(shop_id, is_active);

CREATE TABLE IF NOT EXISTS appointment_products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  appointment_id TEXT NOT NULL REFERENCES appointments(id) ON DELETE CASCADE,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  product_name TEXT NOT NULL,
  qty INTEGER NOT NULL DEFAULT 1 CHECK (qty > 0),
  unit_price_mxn REAL NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_appointment_products_appt ON appointment_products(appointment_id);

CREATE TABLE IF NOT EXISTS subscriptions_log (
  id TEXT PRIMARY KEY,
  shop_id TEXT NOT NULL REFERENCES shops(id) ON DELETE CASCADE,
  plan_tier TEXT NOT NULL,
  months_paid INTEGER NOT NULL DEFAULT 1,
  amount_mxn REAL NOT NULL DEFAULT 0,
  payment_channel TEXT NOT NULL DEFAULT 'SPEI_MANUAL',
  external_ref TEXT,
  approved_at TEXT,
  expires_at TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_subscriptions_shop ON subscriptions_log(shop_id, created_at DESC);

CREATE TABLE IF NOT EXISTS blocked_phones (
  shop_id TEXT NOT NULL REFERENCES shops(id) ON DELETE CASCADE,
  phone TEXT NOT NULL,
  reason TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  PRIMARY KEY (shop_id, phone)
);

CREATE TABLE IF NOT EXISTS ad_banners (
  id TEXT PRIMARY KEY,
  placement TEXT NOT NULL,
  sponsor_name TEXT NOT NULL,
  headline TEXT NOT NULL,
  subtext TEXT,
  cta_label TEXT NOT NULL DEFAULT 'Ver oferta',
  image_url TEXT,
  target_url TEXT NOT NULL,
  municipality_filter TEXT,
  impressions_count INTEGER NOT NULL DEFAULT 0,
  clicks_count INTEGER NOT NULL DEFAULT 0,
  active_until TEXT,
  is_active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_ad_banners_placement ON ad_banners(placement, is_active);

ALTER TABLE shops ADD COLUMN plan_expires_at TEXT;
ALTER TABLE shop_staff ADD COLUMN pin_code TEXT;
ALTER TABLE shop_staff ADD COLUMN commission_pct REAL NOT NULL DEFAULT 50;
ALTER TABLE appointments ADD COLUMN promotion_id TEXT REFERENCES promotions(id) ON DELETE SET NULL;

-- Super Admin Account (admin@beloft.mx — password validado exclusivamente contra secret ADMIN_PASSWORD)
INSERT OR IGNORE INTO users (id, role, full_name, phone, email, password_hash) VALUES
  (
    '11111111-1111-4111-8111-111111111199',
    'SUPER_ADMIN',
    'Admin Beloft',
    '3310000000',
    'admin@beloft.mx',
    'env_secret_managed'
  );
