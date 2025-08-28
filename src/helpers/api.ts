import Axios, { type AxiosRequestConfig } from 'axios'

export const api = Axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})

export const fetcher = <T = unknown>(url: string, config?: AxiosRequestConfig) =>
  api.get<T>(url, config).then((res) => res.data)
