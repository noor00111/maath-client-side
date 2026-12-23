export type Role = "PLAYER" | "OWNER" | "ADMIN";

export type User = {
  id: string;
  name: string;
  email: string;
  photoUrl: string | null;
  phone: string | null;
  provider: "PASSWORD" | "GOOGLE";
  role: Role;
  status: "ACTIVE" | "BLOCKED";
  createdAt: string;
  updatedAt: string;
};
