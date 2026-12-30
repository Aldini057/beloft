-- Beloft Fase 2 & Fase 3: temas por estudio, buffer, anticipos, politicas, extras/add-ons, foto de propuesta y notas tecnicas

ALTER TABLE shops ADD COLUMN default_theme TEXT NOT NULL DEFAULT 'perla';
ALTER TABLE shops ADD COLUMN buffer_minutes INTEGER NOT NULL DEFAULT 0;
ALTER TABLE shops ADD COLUMN deposit_enabled INTEGER NOT NULL DEFAULT 0;
ALTER TABLE shops ADD COLUMN deposit_amount INTEGER NOT NULL DEFAULT 100;
ALTER TABLE shops ADD COLUMN studio_policies_json TEXT;

ALTER TABLE services ADD COLUMN price_is_from INTEGER NOT NULL DEFAULT 0;

CREATE TABLE IF NOT EXISTS service_addons (
  id TEXT PRIMARY KEY,
  shop_id TEXT NOT NULL REFERENCES shops(id) ON DELETE CASCADE,
  service_id TEXT REFERENCES services(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  extra_minutes INTEGER NOT NULL DEFAULT 0,
  extra_price REAL NOT NULL DEFAULT 0,
  price_is_from INTEGER NOT NULL DEFAULT 0,
  is_active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_service_addons_shop ON service_addons(shop_id, is_active);

ALTER TABLE appointments ADD COLUMN addons_json TEXT;
ALTER TABLE appointments ADD COLUMN duration_minutes INTEGER;
ALTER TABLE appointments ADD COLUMN reference_photo_url TEXT;
ALTER TABLE appointments ADD COLUMN estimated_price INTEGER;
ALTER TABLE appointments ADD COLUMN deposit_status TEXT DEFAULT 'NONE';
ALTER TABLE appointments ADD COLUMN deposit_amount INTEGER DEFAULT 0;

CREATE TABLE IF NOT EXISTS studio_client_notes (
  id TEXT PRIMARY KEY,
  shop_id TEXT NOT NULL REFERENCES shops(id) ON DELETE CASCADE,
  client_phone TEXT NOT NULL,
  client_name TEXT NOT NULL,
  technical_notes TEXT NOT NULL DEFAULT '',
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_studio_client_notes_shop_phone ON studio_client_notes(shop_id, client_phone);
