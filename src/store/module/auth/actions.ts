import type { ActionTree } from 'vuex'

import type {
  AuthState,
  LoginPayload,
  RegisterPayload
} from './types'



import { AuthMutationTypes } from './mutations'
import { storage } from '@/services/localStorage'
import { User } from '@/types/user.types'
import { RootState } from '@/types/types'

import { MOCK_USERS } from '@/mock/users.mock'

export enum AuthActionTypes {
  LOGIN = 'LOGIN',
  REGISTER = 'REGISTER',
  LOGOUT = 'LOGOUT',
  INITIALIZE_AUTH = 'INITIALIZE_AUTH'
}

function getStoredUsers(): User[] {
  const users = storage.getUsers()

  if (users.length > 0) {
    return users
  }

  storage.saveUsers(MOCK_USERS)

  return MOCK_USERS
}

export const actions: ActionTree<AuthState, RootState> = {
 async [AuthActionTypes.LOGIN](
  { commit },
  payload: LoginPayload
): Promise<User> {
  commit(AuthMutationTypes.SET_LOADING, true)

  try {
    const users = getStoredUsers()

    const user = users.find(
      item =>
        item.mobile === payload.mobile &&
        item.password === payload.password
    )

    if (!user) {
      throw new Error('شماره موبایل یا رمز عبور اشتباه است')
    }

    commit(AuthMutationTypes.SET_CURRENT_USER, user)

    storage.saveAuth(user.id)

    return user
  } finally {
    commit(AuthMutationTypes.SET_LOADING, false)
  }
},

  async [AuthActionTypes.REGISTER](
    { commit },
    payload: RegisterPayload
  ): Promise<User> {
    const users = storage.getUsers()

    const exists = users.some(
      user => user.mobile === payload.mobile
    )

    if (exists) {
      throw new Error(
        'این شماره موبایل قبلاً ثبت شده است'
      )
    }

    const newUser: User = {
      id: crypto.randomUUID(),
      fullName: payload.fullName,
      mobile: payload.mobile,
      password: payload.password,
      role: 'customer',
      createdAt: new Date().toISOString()
    }

    storage.saveUsers([
      ...users,
      newUser
    ])

    storage.saveAuth(newUser.id)

    commit(
      AuthMutationTypes.SET_CURRENT_USER,
      newUser
    )

    return newUser
  },

[AuthActionTypes.INITIALIZE_AUTH]({ commit }) {
  const userId = storage.getAuth()

  if (!userId) return

  const user = getStoredUsers().find(
    item => item.id === userId
  )

  if (!user) {
    storage.clearAuth()

    commit(
      AuthMutationTypes.SET_CURRENT_USER,
      null
    )

    return
  }

  commit(
    AuthMutationTypes.SET_CURRENT_USER,
    user
  )
},

  [AuthActionTypes.LOGOUT]({ commit }) {
    storage.clearAuth()

    commit(
      AuthMutationTypes.SET_CURRENT_USER,
      null
    )
  }
}
