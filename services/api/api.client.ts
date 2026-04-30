import type { ApiError, ApiOptions } from './api.types'

const BASE_URL = 'https://vpic.nhtsa.dot.gov/api/'

export const api = async <T>(
  endpoint: string,
  options: ApiOptions = {}
): Promise<T> => {
  try {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      signal: options.signal
    })
    if (!res.ok) {
      throw {
        message: `HTTP error: ${res.status}`,
        status: res.status,
        name: 'ApiError'
      } as ApiError
    }

    const data = await res.json()

    return data as T
  } catch (error: any) {
    if (error?.name === 'AbortError') {
      throw error
    }

    console.error('[API ERROR]', error)

    throw {
      message: error?.message || 'Unknown API error',
      status: error?.status,
      name: 'ApiError'
    } as ApiError
  }
}