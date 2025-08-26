// utils/api.ts - Simple API client for proxy-based routing
import axios, { AxiosRequestConfig } from "axios";
import { getAuthToken } from "@/lib/auth";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = getAuthToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    console.log(`🌐 API Request: ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`);
    // Log request data for debugging
    if (config.data) {
      console.log('📤 Request payload:', config.data);
    }
    return config;
  },
  (error) => {
    console.error('❌ Request interceptor error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log(`✅ API Response: ${response.status} ${response.config.method?.toUpperCase()} ${response.config.url}`);
    // Log response data for debugging
    if (response.data) {
      console.log('📥 Response data:', response.data);
    }
    return response.data;
  },
  (error) => {
    // Enhanced error handling with detailed validation information
    const errorData = error.response?.data;
    const status = error.response?.status;
    
    console.error(`❌ API Error: ${status || 'Network'} ${error.config?.method?.toUpperCase()} ${error.config?.url}`);
    
    // Log full error data for debugging
    if (errorData) {
      console.error('📋 Full error data:', errorData);
      
      // Specifically log validation details if they exist
      if (errorData.details && Array.isArray(errorData.details)) {
        console.error('🔍 Validation details:', errorData.details);
      }
    }

    // Extract error message
    const errorMessage =
      errorData?.message || 
      errorData?.error || 
      error.message || 
      "Something went wrong";

    // Handle specific status codes
    if (status === 401) {
      console.warn("🔐 Unauthorized access - token may be expired");
    }

    if (status === 403) {
      console.warn("🚫 Forbidden access");
    }

    // Return consistent error format with all available data
    return Promise.reject({
      message: errorMessage,
      status: status,
      data: {
        ...errorData, // Include all original error data
        error: errorData?.error || errorMessage,
        message: errorData?.message || errorMessage,
        details: errorData?.details || null
      },
    });
  }
);

type ApiResponse<T> = Promise<T>;

export function apiGet<T>(url: string, config?: AxiosRequestConfig): ApiResponse<T> {
  return api.get(url, config);
}

export default api;
