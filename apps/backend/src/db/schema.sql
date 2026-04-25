CREATE TABLE IF NOT EXISTS suppliers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  contact_name TEXT,
  email TEXT,
  phone TEXT,
  website TEXT,
  notes TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  supplier_id INTEGER,
  name TEXT NOT NULL,
  sku TEXT,
  category TEXT,
  brand TEXT,
  supplier_cost REAL NOT NULL DEFAULT 0,
  estimated_shipping_cost REAL NOT NULL DEFAULT 0,
  estimated_marketplace_fee_percent REAL NOT NULL DEFAULT 0,
  estimated_sale_price REAL NOT NULL DEFAULT 0,
  stock_available INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'TESTEAR',
  decision TEXT NOT NULL DEFAULT 'pending',
  notes TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (supplier_id) REFERENCES suppliers(id) ON DELETE SET NULL,
  CHECK (status IN ('TESTEAR', 'OPTIMIZAR', 'STOCKEAR', 'DESCARTAR')),
  CHECK (decision IN ('pending', 'viable', 'not_viable'))
);

CREATE INDEX IF NOT EXISTS idx_products_supplier_id ON products(supplier_id);
CREATE INDEX IF NOT EXISTS idx_products_status ON products(status);
CREATE INDEX IF NOT EXISTS idx_products_decision ON products(decision);
