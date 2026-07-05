import { api } from "../../services/api";
import type {
  AuthResponse,
  LoginPayload,
  RegisterPayload,
  User,
} from "./UserType";

export const UserService = {
  async register(data: RegisterPayload): Promise<User> {
    const res = await api.post<User>("/auth/register", data);
    return res.data;
  },

  async login(data: LoginPayload): Promise<AuthResponse> {
    const res = await api.post<AuthResponse>("/auth/login", data);
    return res.data;
  },

  async getById(id: number): Promise<User> {
    const res = await api.get<User>(`/users/${id}`);
    return res.data;
  },
};
