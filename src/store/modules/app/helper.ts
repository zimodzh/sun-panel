import { createStoreStorage } from '@/utils/storage'

export type Theme = 'light' | 'dark' | 'auto'

export type Language = 'zh-CN' | 'en-US'

export interface AppState {
  siderCollapsed: boolean
  theme: Theme
  language: Language
}

export function defaultSetting(): AppState {
  const lan = (navigator.language).toLowerCase()
  let language: Language = 'en-US'
  if (lan.includes('zh'))
    language = 'zh-CN'

  return { siderCollapsed: false, theme: 'auto', language }
}

const storage = createStoreStorage<AppState>('appSetting', defaultSetting)

export const getLocalSetting = storage.get
export const setLocalSetting = storage.set
export const removeLocalState = storage.remove
