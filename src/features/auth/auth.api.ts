import { api, errorStatus } from "@/lib/api";
import type { LoginValues, RegisterValues } from "./auth.validation";
import type { User } from "./auth.types";

type Envelope<T> = { success: true; data: T };

export async function register(values: RegisterValues) {
  const { data } = await api.post<Envelope<User>>("/auth/register", values);
  return data.data;
}

export async function login(values: LoginValues) {
  const { data } = await api.post<Envelope<User>>("/auth/login", values);
  return data.data;
}

export async function loginWithGoogle(idToken: string) {
  const { data } = await api.post<Envelope<User>>("/auth/google", { idToken });
  return data.data;
}

export async function logout() {
  await api.post("/auth/logout");
}

export async function getMe() {
  try {
    const { data } = await api.get<Envelope<User>>("/auth/me");
    return data.data;
  } catch (error) {
    const status = errorStatus(error);
    if (status === 401 || status === 403) {
      await logout().catch(() => undefined);
      return null;
    }
    throw error;
  }
}
