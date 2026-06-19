import type { AuthState } from './index'
import { createStoreStorage } from '@/utils/storage'
import { VisitMode } from '@/enums/auth'

const storage = createStoreStorage<AuthState>('AUTH_TOKEN', () => ({
  token: null,
  userInfo: null,
  visitMode: VisitMode.VISIT_MODE_LOGIN,
}))

export const setStorage = storage.set
export const getStorage = storage.get
export const removeToken = storage.remove
