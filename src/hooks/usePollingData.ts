import { onMounted, onUnmounted, ref } from 'vue'
import type { Ref } from 'vue'
import type { Response } from '@/utils/request'

const MIN_INTERVAL = 2000

export function usePollingData<T>(
  fetcher: () => Promise<Response<T>>,
  interval: number,
): Ref<T | null> {
  const data = ref<T | null>(null) as Ref<T | null>
  let timer: NodeJS.Timer

  async function getData() {
    try {
      const res = await fetcher()
      if (res.code === 0)
        data.value = res.data
    }
    catch {
    }
  }

  const effectiveInterval = (!interval || interval <= MIN_INTERVAL) ? MIN_INTERVAL : interval

  onMounted(() => {
    getData()
    timer = setInterval(getData, effectiveInterval)
  })

  onUnmounted(() => {
    clearInterval(timer)
  })

  return data
}
