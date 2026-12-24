import axios from "axios";

export const api = axios.create({
  baseURL: "/api",
  withCredentials: true,
});

type ApiErrorBody = {
  message?: string;
  errors?: Record<string, string[] | undefined>;
};

function errorBody(error: unknown): ApiErrorBody | undefined {
  return axios.isAxiosError<ApiErrorBody>(error) ? error.response?.data : undefined;
}

export function errorStatus(error: unknown) {
  return axios.isAxiosError(error) ? error.response?.status : undefined;
}

export function errorMessage(error: unknown, fallback = "Something went wrong. Please try again.") {
  if (axios.isAxiosError(error) && !error.response) return "Can't reach the server. Check your connection.";
  const message = errorBody(error)?.message;
  if (message) return message;
  if ((errorStatus(error) ?? 0) >= 500) return "The server isn't answering right now. Try again in a minute.";
  return fallback;
}

export function fieldErrors(error: unknown) {
  const errors = errorBody(error)?.errors ?? {};
  return Object.fromEntries(
    Object.entries(errors).flatMap(([field, messages]) => (messages?.[0] ? [[field, messages[0]]] : [])),
  );
}
