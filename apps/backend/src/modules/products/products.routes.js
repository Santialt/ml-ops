import { Router } from "express";

import {
  addProduct,
  changeProductDecision,
  changeProductStatus,
  editProduct,
  getProduct,
  getProducts,
  removeProduct
} from "./products.service.js";

export const productsRouter = Router();

productsRouter.get("/", (req, res, next) => {
  try {
    res.json(getProducts(req.query));
  } catch (err) {
    next(err);
  }
});

productsRouter.get("/:id", (req, res, next) => {
  try {
    res.json(getProduct(Number(req.params.id)));
  } catch (err) {
    next(err);
  }
});

productsRouter.post("/", (req, res, next) => {
  try {
    res.status(201).json(addProduct(req.body));
  } catch (err) {
    next(err);
  }
});

productsRouter.put("/:id", (req, res, next) => {
  try {
    res.json(editProduct(Number(req.params.id), req.body));
  } catch (err) {
    next(err);
  }
});

productsRouter.delete("/:id", (req, res, next) => {
  try {
    removeProduct(Number(req.params.id));
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

productsRouter.patch("/:id/status", (req, res, next) => {
  try {
    res.json(changeProductStatus(Number(req.params.id), req.body.status));
  } catch (err) {
    next(err);
  }
});

productsRouter.patch("/:id/decision", (req, res, next) => {
  try {
    res.json(changeProductDecision(Number(req.params.id), req.body.decision));
  } catch (err) {
    next(err);
  }
});
