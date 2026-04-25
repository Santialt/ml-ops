import { httpError } from "../../shared/http-error.js";
import { toNumber } from "../../shared/parse.js";

function roundToTwo(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function normalizeMarginInput(body) {
  const input = {
    salePrice: toNumber(body.salePrice),
    supplierCost: toNumber(body.supplierCost),
    shippingCost: toNumber(body.shippingCost),
    marketplaceFeePercent: toNumber(body.marketplaceFeePercent)
  };

  if (input.salePrice <= 0) {
    throw httpError(400, "Sale price must be greater than 0");
  }

  if (input.supplierCost < 0) {
    throw httpError(400, "Supplier cost must be greater than or equal to 0");
  }

  if (input.shippingCost < 0) {
    throw httpError(400, "Shipping cost must be greater than or equal to 0");
  }

  if (input.marketplaceFeePercent < 0 || input.marketplaceFeePercent > 100) {
    throw httpError(400, "Marketplace fee percent must be between 0 and 100");
  }

  if (input.marketplaceFeePercent === 100) {
    throw httpError(400, "Marketplace fee percent must be less than 100 to calculate break-even price");
  }

  return input;
}

export function calculateMargin(body) {
  const {
    salePrice,
    supplierCost,
    shippingCost,
    marketplaceFeePercent
  } = normalizeMarginInput(body);

  const feeRate = marketplaceFeePercent / 100;
  const marketplaceFeeAmount = salePrice * feeRate;
  const totalCost = supplierCost + shippingCost + marketplaceFeeAmount;
  const grossProfit = salePrice - totalCost;
  const marginPercent = (grossProfit / salePrice) * 100;
  const breakEvenPrice = totalCost / (1 - feeRate);

  return {
    salePrice: roundToTwo(salePrice),
    supplierCost: roundToTwo(supplierCost),
    shippingCost: roundToTwo(shippingCost),
    marketplaceFeePercent: roundToTwo(marketplaceFeePercent),
    marketplaceFeeAmount: roundToTwo(marketplaceFeeAmount),
    totalCost: roundToTwo(totalCost),
    grossProfit: roundToTwo(grossProfit),
    marginPercent: roundToTwo(marginPercent),
    breakEvenPrice: roundToTwo(breakEvenPrice)
  };
}
