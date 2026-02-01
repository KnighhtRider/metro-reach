import { loginStart, loginSuccess, loginFailure } from "./authSlice";
import { loginAdminApi } from "./authApi";

export const loginAdmin = (credentials) => async (dispatch) => {
  try {
    dispatch(loginStart());
    const data = await loginAdminApi(credentials);
    dispatch(loginSuccess(data));
  } catch (error) {
    dispatch(
      loginFailure(
        error.response?.data?.message || "Login failed"
      )
    );
  }
};
