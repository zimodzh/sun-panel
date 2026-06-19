import { ss } from '.'

export interface StoreStorage<T> {
  get: () => T
  set: (state: T) => void
  remove: () => void
}

export function createStoreStorage<T>(key: string, defaultValue: () => T): StoreStorage<T> {
  return {
    get(): T {
      const stored: T | undefined = ss.get(key)
      return { ...defaultValue(), ...stored }
    },
    set(state: T): void {
      ss.set(key, state)
    },
    remove(): void {
      ss.remove(key)
    },
  }
}
