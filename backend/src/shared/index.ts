import { ApiResponse } from "../types/ApiResponse";

export function ok<T>(message: string, data: T): ApiResponse<T> {
  return {
    success: true,
    message,
    data,
  };
}
export function fail(
  message: string,
  errors?: Record<string, string[]>,
): ApiResponse<null> {
  return {
    success: false,
    message,
    data: null,
    ...(errors && { errors }),
  };
}
