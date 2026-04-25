import { httpError } from "../../shared/http-error.js";
import {
  createSupplier,
  deleteSupplier,
  findSupplierById,
  listSuppliers,
  updateSupplier
} from "./suppliers.repository.js";

function normalizeSupplierInput(body) {
  const name = body.name?.trim();

  if (!name) {
    throw httpError(400, "Supplier name is required");
  }

  return {
    name,
    contactName: body.contactName?.trim() || null,
    email: body.email?.trim() || null,
    phone: body.phone?.trim() || null,
    website: body.website?.trim() || null,
    notes: body.notes?.trim() || null
  };
}

export function getSuppliers() {
  return listSuppliers();
}

export function getSupplier(id) {
  const supplier = findSupplierById(id);

  if (!supplier) {
    throw httpError(404, "Supplier not found");
  }

  return supplier;
}

export function addSupplier(body) {
  return createSupplier(normalizeSupplierInput(body));
}

export function editSupplier(id, body) {
  getSupplier(id);
  return updateSupplier(id, normalizeSupplierInput(body));
}

export function removeSupplier(id) {
  getSupplier(id);
  deleteSupplier(id);
}
