import { getDatabase } from "../../db/connection.js";

function mapSupplier(row) {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    name: row.name,
    contactName: row.contact_name,
    email: row.email,
    phone: row.phone,
    website: row.website,
    notes: row.notes,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

export function listSuppliers() {
  const rows = getDatabase()
    .prepare("SELECT * FROM suppliers ORDER BY name ASC")
    .all();

  return rows.map(mapSupplier);
}

export function findSupplierById(id) {
  const row = getDatabase()
    .prepare("SELECT * FROM suppliers WHERE id = ?")
    .get(id);

  return mapSupplier(row);
}

export function createSupplier(data) {
  const result = getDatabase()
    .prepare(
      `INSERT INTO suppliers (name, contact_name, email, phone, website, notes)
       VALUES (?, ?, ?, ?, ?, ?)`
    )
    .run(data.name, data.contactName, data.email, data.phone, data.website, data.notes);

  return findSupplierById(result.lastInsertRowid);
}

export function updateSupplier(id, data) {
  getDatabase()
    .prepare(
      `UPDATE suppliers
       SET name = ?,
           contact_name = ?,
           email = ?,
           phone = ?,
           website = ?,
           notes = ?,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`
    )
    .run(data.name, data.contactName, data.email, data.phone, data.website, data.notes, id);

  return findSupplierById(id);
}

export function deleteSupplier(id) {
  const result = getDatabase()
    .prepare("DELETE FROM suppliers WHERE id = ?")
    .run(id);

  return result.changes > 0;
}
