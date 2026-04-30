export type ApiError = {
  message: string
  status?: number
  name?: string
}

export type ApiOptions = {
  signal?: AbortSignal
}