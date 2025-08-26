// types/api-error.ts
export interface ApiErrorResponse {
  response?: {
    data?: {
      error: string;
      errors?: string[];
      [key: string]: any;
    };
    [key: string]: any;
  };
  message?: string;
  code?: string;
  [key: string]: any;
}

export interface ApiSuccessResponse {}
export interface GoogleAPIErorrResponse {
    data?:{
      error?: string;
    }
}
