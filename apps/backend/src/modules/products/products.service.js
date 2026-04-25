import { findSupplierById } from "../suppliers/suppliers.repository.js";
import { httpError } from "../../shared/http-error.js";
import { toNullableNumber, toNumber } from "../../shared/parse.js";
import { PRODUCT_DECISIONS, PRODUCT_STATUSES } from "./products.constants.js";
import {
  createProduct,
  deleteProduct,
  findProductById,
  listProducts,
  updateProduct,
  updateProductDecision,
  updateProductStatus
} from "./products.repository.js";

function assertValidStatus(status) {
  if (!PRODUCT_STATUSES.includes(status)) {
    throw httpError(400, "Invalid product status");
  }
}

function assertValidDecision(decision) {
  if (!PRODUCT_DECISIONS.includes(decision)) {
    throw httpError(400, "Invalid product decision");
  }
}

function assertSupplierExists(supplierId) {
  if (supplierId && !findSupplierById(supplierId)) {
    throw httpError(400, "Supplier does not exist");
  }
}

function normalizeProductInput(body) {
  const name = body.name?.trim();
  const status = body.status || "TESTEAR";
  const decision = body.decision || "pending";
  const supplierId = toNullableNumber(body.supplierId);

  if (!name) {
    throw httpError(400, "Product name is required");
  }

  assertValidStatus(status);
  assertValidDecision(decision);
  assertSupplierExists(supplierId);

  return {
    supplierId,
    name,
    sku: body.sku?.trim() || null,
    category: body.category?.trim() || null,
    brand: body.brand?.trim() || null,
    supplierCost: toNumber(body.supplierCost),
    estimatedShippingCost: toNumber(body.estimatedShippingCost),
    estimatedMarketplaceFeePercent: toNumber(body.estimatedMarketplaceFeePercent),
    estimatedSalePrice: toNumber(body.estimatedSalePrice),
    stockAvailable: toNumber(body.stockAvailable),
    status,
    decision,
    notes: body.notes?.trim() || null
  };
}

function normalizeFilters(query) {
  const filters = {
    status: query.status,
    decision: query.decision,
    supplierId: toNullableNumber(query.supplierId),
    search: query.search?.trim()
  };

  if (filters.status) {
    assertValidStatus(filters.status);
  }

  if (filters.decision) {
    assertValidDecision(filters.decision);
  }

  return filters;
}

export function getProducts(query) {
  return listProducts(normalizeFilters(query));
}

export function getProduct(id) {
  const product = findProductById(id);

  if (!product) {
    throw httpError(404, "Product not found");
  }

  return product;
}

export function addProduct(body) {
  return createProduct(normalizeProductInput(body));
}

export function editProduct(id, body) {
  getProduct(id);
  return updateProduct(id, normalizeProductInput(body));
}

export function removeProduct(id) {
  getProduct(id);
  deleteProduct(id);
}

export function changeProductStatus(id, status) {
  getProduct(id);
  assertValidStatus(status);
  return updateProductStatus(id, status);
}

export function changeProductDecision(id, decision) {
  getProduct(id);
  assertValidDecision(decision);
  return updateProductDecision(id, decision);
}
