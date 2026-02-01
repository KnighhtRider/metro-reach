import bcrypt from "bcrypt";
import { findAdminByEmail } from "../admins/admin.service.js";
import { generateToken } from "../../utils/token.js";

export const loginAdmin = async ({ email, password }) => {
  const admin = await findAdminByEmail(email);

  if (!admin) {
    throw { statusCode: 401, message: "Invalid credentials" };
  }

  const isMatch = await bcrypt.compare(password, admin.password);

  if (!isMatch) {
    throw { statusCode: 401, message: "Invalid credentials" };
  }

  return {
    token: generateToken({
      id: admin._id,
      role: admin.role,
    }),
    admin: {
      id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
    },
  };
};
