import { getDatabase } from "../../db/connection.js";

function mapProduct(row) {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    supplierId: row.supplier_id,
    supplierName: row.supplier_name,
    name: row.name,
    sku: row.sku,
    category: row.category,
    brand: row.brand,
    supplierCost: row.supplier_cost,
    estimatedShippingCost: row.estimated_shipping_cost,
    estimatedMarketplaceFeePercent: row.estimated_marketplace_fee_percent,
    estimatedSalePrice: row.estimated_sale_price,
    stockAvailable: row.stock_available,
    status: row.status,
    decision: row.decision,
    notes: row.notes,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function buildProductFilters(filters) {
  const where = [];
  const params = [];

  if (filters.status) {
    where.push("p.status = ?");
    params.push(filters.status);
  }

  if (filters.decision) {
    where.push("p.decision = ?");
    params.push(filters.decision);
  }

  if (filters.supplierId) {
    where.push("p.supplier_id = ?");
    params.push(filters.supplierId);
  }

  if (filters.search) {
    where.push("(p.name LIKE ? OR p.sku LIKE ? OR p.brand LIKE ? OR p.category LIKE ?)");
    const term = `%${filters.search}%`;
    params.push(term, term, term, term);
  }

  return {
    clause: where.length ? `WHERE ${where.join(" AND ")}` : "",
    params
  };
}

export function listProducts(filters = {}) {
  const { clause, params } = buildProductFilters(filters);
  const rows = getDatabase()
    .prepare(
      `SELECT p.*, s.name AS supplier_name
       FROM products p
       LEFT JOIN suppliers s ON s.id = p.supplier_id
       ${clause}
       ORDER BY p.updated_at DESC, p.id DESC`
    )
    .all(...params);

  return rows.map(mapProduct);
}

export function findProductById(id) {
  const row = getDatabase()
    .prepare(
      `SELECT p.*, s.name AS supplier_name
       FROM products p
       LEFT JOIN suppliers s ON s.id = p.supplier_id
       WHERE p.id = ?`
    )
    .get(id);

  return mapProduct(row);
}

export function createProduct(data) {
  const result = getDatabase()
    .prepare(
      `INSERT INTO products (
         supplier_id,
         name,
         sku,
         category,
         brand,
         supplier_cost,
         estimated_shipping_cost,
         estimated_marketplace_fee_percent,
         estimated_sale_price,
         stock_available,
         status,
         decision,
         notes
       )
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      data.supplierId,
      data.name,
      data.sku,
      data.category,
      data.brand,
      data.supplierCost,
      data.estimatedShippingCost,
      data.estimatedMarketplaceFeePercent,
      data.estimatedSalePrice,
      data.stockAvailable,
      data.status,
      data.decision,
      data.notes
    );

  return findProductById(result.lastInsertRowid);
}

export function updateProduct(id, data) {
  getDatabase()
    .prepare(
      `UPDATE products
       SET supplier_id = ?,
           name = ?,
           sku = ?,
           category = ?,
           brand = ?,
           supplier_cost = ?,
           estimated_shipping_cost = ?,
           estimated_marketplace_fee_percent = ?,
           estimated_sale_price = ?,
           stock_available = ?,
           status = ?,
           decision = ?,
           notes = ?,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`
    )
    .run(
      data.supplierId,
      data.name,
      data.sku,
      data.category,
      data.brand,
      data.supplierCost,
      data.estimatedShippingCost,
      data.estimatedMarketplaceFeePercent,
      data.estimatedSalePrice,
      data.stockAvailable,
      data.status,
      data.decision,
      data.notes,
      id
    );

  return findProductById(id);
}

export function deleteProduct(id) {
  const result = getDatabase()
    .prepare("DELETE FROM products WHERE id = ?")
    .run(id);

  return result.changes > 0;
}

export function updateProductStatus(id, status) {
  getDatabase()
    .prepare("UPDATE products SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?")
    .run(status, id);

  return findProductById(id);
}

export function updateProductDecision(id, decision) {
  getDatabase()
    .prepare("UPDATE products SET decision = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?")
    .run(decision, id);

  return findProductById(id);
}
