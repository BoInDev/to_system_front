// store/roles.js
export const namespaced = true

export const state = () => ({
  list: [],
  status: 'idle',
  error: null,
})

export const getters = {
  all: (state) => state.list,
  status: (state) => state.status,
  error: (state) => state.error,
}

export const mutations = {
  SET_LIST(state, roles) {
    state.list = roles
  },
  SET_STATUS(state, status) {
    state.status = status
  },
  SET_ERROR(state, error) {
    state.error = error
  },
}

export const actions = {
  async fetchAll({ commit, state }) {
    if (state.status === 'success') return

    commit('SET_STATUS', 'loading')
    commit('SET_ERROR', null)

    try {
      const response = await this.$axios.post('/api/masterdata/dropdown/role/all')
      if (response.data && response.data.status === 200) {
        commit('SET_LIST', response.data.data)
        commit('SET_STATUS', 'success')
      } else {
        throw new Error('API response indicates an error')
      }
    } catch (error) {
      console.error('Error fetching roles:', error)
      commit('SET_ERROR', 'ບໍ່ສາມາດໂຫຼດຂໍ້ມູນຕຳແໜ່ງໄດ້')
      commit('SET_STATUS', 'error')
    }
  },
}
