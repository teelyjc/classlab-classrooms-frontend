import { AxiosInstance, isAxiosError } from "axios";
import axios, { AxiosRequestConfig } from "axios";

const options: AxiosRequestConfig = {
  // baseURL: process.env.NEXT_PUBLIC_API_URL,
  baseURL: "http://localhost:4000",
  withCredentials: true,
};

export const http: AxiosInstance = axios.create(options);

export const throwError = (e: unknown) => {
  if (!isAxiosError<{ success: boolean, error: { statusCode: number, message: string } }>(e)) return;
  return e.response?.data;
};

export type HttpError = {
  success: boolean,
  error: {
    statusCode: number,
    message: string,
  }
}
export const isHttpError = (obj: unknown): obj is HttpError => {
  const err = obj as HttpError;
  return err &&
    typeof err === "object" &&
    typeof err["success"] === "boolean" &&
    typeof err["error"] === "object" &&
    typeof err["error"]["message"] === "string" &&
    typeof err["error"]["statusCode"] === "number";
};
