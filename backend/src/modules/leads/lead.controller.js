import * as leadService from "./lead.service.js";
import { successResponse } from "../../utils/response.js";

export const create = async (req, res, next) => {
  try {
    const lead = await leadService.createLead(req.body);
    successResponse(res, lead, "Lead submitted successfully");
  } catch (error) {
    next(error);
  }
};

export const update = async (req, res, next) => {
  try {
    const lead = await leadService.updateLead(req.params.id, req.body);
    successResponse(res, lead, "Lead updated");
  } catch (error) {
    next(error);
  }
};

export const getOne = async (req, res, next) => {
  try {
    const lead = await leadService.getLeadById(req.params.id);
    successResponse(res, lead);
  } catch (error) {
    next(error);
  }
};

export const list = async (req, res, next) => {
  try {
    const result = await leadService.listLeads(req.query, req.query);
    successResponse(res, result);
  } catch (error) {
    next(error);
  }
};
