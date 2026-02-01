import { Admin } from "./admin.model.js";

export const findAdminByEmail = (email) => {
  return Admin.findOne({ email, active: true }).select("+password");
};

export const createAdmin = (data) => {
  return Admin.create(data);
};
