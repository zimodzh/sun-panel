import { createStoreStorage } from '@/utils/storage'

export interface Config {
  name: string
  config: any
}

export interface ModuleConfigState {
  [key: string]: any
}

function defaultState(): ModuleConfigState {
  return {}
}

const storage = createStoreStorage<ModuleConfigState>('moduleConfig', defaultState)

export const getLocalState = storage.get
export const setLocalState = storage.set
