import { ApiResponse } from '@gymtracker/types';

export class ResponseUtil {
  static success<T>(data: T): ApiResponse<T> {
    return {
      success: true,
      data,
    };
  }

  static error(message: string, statusCode?: number): ApiResponse {
    return {
      success: false,
      error: message,
      statusCode,
    };
  }
}
