import { api } from './api/api.client'

export type CarMakeApi = {
  Make_ID: number
  Make_Name: string
}

type CarMakesResponseApi = {
  Results: CarMakeApi[]
}

// 🟢 як використовує UI
export type CarMake = {
  id: number
  name: string
}

export const getCarMakes = async (): Promise<CarMake[]> => {
  const data = await api<CarMakesResponseApi>(
    'vehicles/getallmakes?format=json'
  )

  return data.Results.map(item => ({
    id: item.Make_ID,
    name: item.Make_Name
  }))
}