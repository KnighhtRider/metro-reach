import * as inventoryService from "./inventory.service.js";
import { successResponse } from "../../utils/response.js";

export const create = async (req, res, next) => {
  try {
    const inventory = await inventoryService.createInventory(req.body);
    successResponse(res, inventory, "Inventory created");
  } catch (error) {
    next(error);
  }
};

export const update = async (req, res, next) => {
  try {
    const inventory = await inventoryService.updateInventory(
      req.params.id,
      req.body
    );
    successResponse(res, inventory, "Inventory updated");
  } catch (error) {
    next(error);
  }
};

export const getOne = async (req, res, next) => {
  try {
    const inventory = await inventoryService.getInventoryById(req.params.id);
    successResponse(res, inventory);
  } catch (error) {
    next(error);
  }
};

export const list = async (req, res, next) => {
  try {
    const result = await inventoryService.listInventory(req.query, req.query);
    successResponse(res, result);
  } catch (error) {
    next(error);
  }
};
