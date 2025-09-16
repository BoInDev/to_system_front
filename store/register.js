import axios from 'axios'

export const state = () => ({
  registerStatus: 'idle',
  registerError: null,
})

export const getters = {
  status: (state) => state.registerStatus,
  error: (state) => state.registerError,
}

export const mutations = {
  SET_REGISTER_STATUS_LOADING(state) {
    state.registerStatus = 'loading'
    state.registerError = null
  },
  SET_REGISTER_STATUS_SUCCESS(state) {
    state.registerStatus = 'success'
  },
  SET_REGISTER_STATUS_ERROR(state, error) {
    state.registerStatus = 'error'
    state.registerError = error
  },
  RESET_REGISTER_STATUS(state) {
    state.registerStatus = 'idle'
    state.registerError = null
  },
}

export const actions = {
async registerUser({ commit }, userData) {
  commit('SET_REGISTER_STATUS_LOADING')

  try {
    const payload = { ...userData }

    const api = this.$axios || require('axios')
    let response = await (api.$post
      ? api.$post('/api/register/user', payload)
      : api.post('/api/register/user', payload).then(res => res.data))

    console.log('👉 Response from API:', response)

    // FIX: handle plain string response
    if (response === 'successful' || response === 'success') {
      commit('SET_REGISTER_STATUS_SUCCESS')
      return { success: true, message: 'ເພີ່ມສຳເລັດ' }
    } else {
      throw new Error(typeof response === 'string' ? response : 'Server error')
    }
  } catch (error) {
    const errorMessage =
      error.response?.data?.message ||
      error.message ||
      'ເກີດຂໍ້ຜິດພາດໃນການບັນທຶກຂໍ້ມູນ'

    commit('SET_REGISTER_STATUS_ERROR', errorMessage)
    return { success: false, message: errorMessage }
  }
},

  resetStatus({ commit }) {
    commit('RESET_REGISTER_STATUS')
  },
}
