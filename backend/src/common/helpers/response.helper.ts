export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  statusCode: number;
}

export function successResponse<T>(data: T, message = 'Success', statusCode = 200): ApiResponse<T> {
  return { success: true, statusCode, message, data };
}
