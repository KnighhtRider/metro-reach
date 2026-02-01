import { loginAdmin } from "./auth.service.js";
import { successResponse } from "../../utils/response.js";

export const adminLogin = async (req, res, next) => {
  try {
    const result = await loginAdmin(req.body);
    successResponse(res, result, "Login successful");
  } catch (error) {
    next(error);
  }
};
