import { AxiosInstance } from "axios";
import axios, { AxiosRequestConfig } from "axios";

const options: AxiosRequestConfig = {
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
};

export const http: AxiosInstance = axios.create(options);
