import api from "../api/axios";
import type {
  LoginRequest,
  RegisterRequest,
  AuthResponse,
} from "../types/auth";

export const registerUser = async (
  data: RegisterRequest
): Promise<string> => {

  const response = await api.post(
    "/api/auth/register",
    data
  );

  return response.data;
};

export const loginUser = async (
  data: LoginRequest
): Promise<AuthResponse> => {

  const response = await api.post(
    "/api/auth/login",
    data
  );

  return response.data;
};

export const getUserContent = async () => {
  const response = await api.get("/api/user");
  return response.data;
};

export const getAdminContent = async () => {
  const response = await api.get("/api/admin");
  return response.data;
};