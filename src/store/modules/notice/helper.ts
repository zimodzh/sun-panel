import { createStoreStorage } from '@/utils/storage'

export interface NoticeStore {
  global: number[]
  username: { [key: string]: number[] }
}

export function defaultSetting(): NoticeStore {
  return { global: [], username: {} }
}

const storage = createStoreStorage<NoticeStore>('noticeStore', defaultSetting)

export const getLocalSetting = storage.get
export const setLocalSetting = storage.set
