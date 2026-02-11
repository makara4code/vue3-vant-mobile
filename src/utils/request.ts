import type { AxiosError, AxiosInstance, AxiosRequestConfig, AxiosResponse, InternalAxiosRequestConfig } from 'axios'
import axios from 'axios'
import { showNotify } from 'vant'
import { STORAGE_TOKEN_KEY } from '@/stores/mutation-type'

// This is used to set the Token KEY when making requests to the backend
// You can modify it according to your needs, common options include Access-Token, Authorization
// Note: please use hyphens `-` as separators,
// to avoid custom headers being dropped by load balancers like nginx
export const REQUEST_TOKEN_KEY = 'Access-Token'

// Create axios instance
const request = axios.create({
  // Default prefix for API requests
  baseURL: import.meta.env.VITE_APP_API_BASE_URL,
  timeout: 6000, // Request timeout
})

export type RequestError = AxiosError<{
  message?: string
  result?: any
  errorMessage?: string
}>

// Error interceptor handler
function errorHandler(error: RequestError): Promise<any> {
  if (error.response) {
    const { data = {}, status, statusText } = error.response
    // 403 Forbidden
    if (status === 403) {
      showNotify({
        type: 'danger',
        message: (data && data.message) || statusText,
      })
    }
    // 401 Not logged in / Unauthorized
    if (status === 401 && data.result && data.result.isLogin) {
      showNotify({
        type: 'danger',
        message: 'Authorization verification failed',
      })
      // If you need to redirect to the login page directly
      // location.replace(loginRoutePath)
    }
  }
  return Promise.reject(error)
}

// Request interceptor
function requestHandler(config: InternalAxiosRequestConfig): InternalAxiosRequestConfig | Promise<InternalAxiosRequestConfig> {
  const savedToken = localStorage.getItem(STORAGE_TOKEN_KEY)
  // If token exists
  // Attach custom token to each request, modify according to your needs
  if (savedToken)
    config.headers[REQUEST_TOKEN_KEY] = savedToken

  return config
}

// Add a request interceptor
request.interceptors.request.use(requestHandler, errorHandler)

// Response interceptor
function responseHandler(response: AxiosResponse) {
  return response.data
}

// Add a response interceptor
request.interceptors.response.use(responseHandler, errorHandler)

interface RequestInstance extends AxiosInstance {
  <T = any>(url: string, config?: AxiosRequestConfig): Promise<T>
  <T = any>(config: AxiosRequestConfig): Promise<T>
  get: <T = any>(url: string, config?: AxiosRequestConfig) => Promise<T>
  post: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => Promise<T>
  put: <T = any>(url: string, data?: any, config?: AxiosRequestConfig) => Promise<T>
  delete: <T = any>(url: string, config?: AxiosRequestConfig) => Promise<T>
}

export default request as unknown as RequestInstance
