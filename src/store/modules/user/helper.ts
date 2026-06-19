import { createStoreStorage } from '@/utils/storage'

export interface UserInfo extends User.Info {
}

export interface UserState {
  userInfo: UserInfo
}

export function defaultSetting(): UserState {
  return {
    userInfo: {
      name: '-- --',
    },
  }
}

const storage = createStoreStorage<UserState>('userStorage', defaultSetting)

export const getLocalState = storage.get
export const setLocalState = storage.set
