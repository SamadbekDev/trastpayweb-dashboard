import type { UserRole } from "@/modules/content/types";

export type AdminUser = {
  id: string;
  email: string;
  role: UserRole;
  mustChangePassword?: boolean;
};
