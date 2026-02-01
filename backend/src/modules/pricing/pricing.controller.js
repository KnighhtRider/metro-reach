import * as pricingService from "./pricing.service.js";
import { successResponse } from "../../utils/response.js";

export const create = async (req, res, next) => {
  try {
    const pricing = await pricingService.createPricing(req.body);
    successResponse(res, pricing, "Pricing created");
  } catch (error) {
    next(error);
  }
};

export const update = async (req, res, next) => {
  try {
    const pricing = await pricingService.updatePricing(
      req.params.id,
      req.body
    );
    successResponse(res, pricing, "Pricing updated");
  } catch (error) {
    next(error);
  }
};

export const getByInventory = async (req, res, next) => {
  try {
    const pricing = await pricingService.getPricingByInventory(
      req.params.inventoryId
    );
    successResponse(res, pricing);
  } catch (error) {
    next(error);
  }
};

export const list = async (req, res, next) => {
  try {
    const result = await pricingService.listPricing(req.query, req.query);
    successResponse(res, result);
  } catch (error) {
    next(error);
  }
};
