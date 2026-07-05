import { api } from "../../services/api";
import type { AdminStats } from "./AdminType";

export const AdminService = {
  async getStats(): Promise<AdminStats> {
    const res = await api.get<AdminStats>("/admin/stats");
    return res.data;
  },
};
