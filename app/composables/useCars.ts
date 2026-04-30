import { getCarMakes, type CarMake } from '~~/services/car.service'
import type { ApiError } from '~~/services/api/api.types'

export const useCars = () => {
  const cars = ref<CarMake[]>([])
  const loading = ref(false)
  const error = ref<ApiError | null>(null)
  const hasData = computed(() => cars.value.length > 0)

  const fetchCars = async () => {
    loading.value = true
    error.value = null

    try {
      cars.value = await getCarMakes()
    } catch (e) {
      error.value = e as ApiError
    } finally {
      loading.value = false
    }
  }

  onMounted(fetchCars)

  return {
    cars,
    loading,
    error,
    fetchCars,
    hasData
  }
}