/** * src/lib/api-response.ts * Utilitários para respostas de API padronizadas */ export interface ApiResponse<
  T = any
> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
/** * Retorna resposta de sucesso */ export function successResponse<T>(
  data: T,
  message?: string
): ApiResponse<T> {
  return { success: true, data, message };
}
/** * Retorna resposta de erro */ export function errorResponse(
  error: string,
  message?: string
): ApiResponse {
  return { success: false, error, message };
}
/** * Retorna resposta com paginação */ export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
  message?: string;
}
export function paginatedResponse<T>(
  data: T[],
  page: number,
  pageSize: number,
  total: number,
  message?: string
): PaginatedResponse<T> {
  return {
    success: true,
    data,
    pagination: {
      page,
      pageSize,
      total,
      totalPages: Math.ceil(total / pageSize),
    },
    message,
  };
}
