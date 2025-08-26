// store/items.js
export const state = () => ({
  item: null,
  items: [],
  loading: false,
  error: null
})

export const mutations = {
  SET_ITEM(state, payload) {
    state.item = payload
  },
  SET_CARTS(state, payload) {
    state.items = payload.data
  },
  SET_LOADING(state, status) {
    state.loading = status
  },
  SET_ERROR(state, error) {
    state.error = error
  }
}

export const actions = {
  //  Get all items
  async fetchProduct({ commit }) {
    commit('SET_LOADING', true)
    try {
      const res = await this.$axios.$get('https://api.sheety.co/ac303897a7c3a5778b729025f83c2f2e/dataBase/data')
      commit('SET_CARTS', res)
    } catch (err) {
      commit('SET_ERROR', err.message)
    } finally {
      commit('SET_LOADING', false)
    }
  },

  //  Create
  async createPorduct({ commit }, payload) {
    commit('SET_LOADING', true)
    try {
      const res = await this.$axios.$post('https://api.sheety.co/ac303897a7c3a5778b729025f83c2f2e/dataBase/data', payload)
      commit('SET_ITEM', res)
      return res
    } catch (err) {
      commit('SET_ERROR', err.message)
      throw err
    } finally {
      commit('SET_LOADING', false)
    }
  },

  //  Edit (PUT or PATCH)
  async updateProduct({ commit }, { id, payload }) {
    commit('SET_LOADING', true)
    try {
      const res = await this.$axios.$put(`https://api.sheety.co/ac303897a7c3a5778b729025f83c2f2e/dataBase/data/${id}`, payload)
      commit('SET_ITEM', res)
      return res
    } catch (err) {
      commit('SET_ERROR', err.message)
      throw err
    } finally {
      commit('SET_LOADING', false)
    }
  },

  //  Delete
  async deleteProduct({ commit }, id) {
    commit('SET_LOADING', true)
    try {
      const res = await this.$axios.$delete(`https://api.sheety.co/ac303897a7c3a5778b729025f83c2f2e/dataBase/data/${id}`)
      commit('SET_ITEM', null)
      return res
    } catch (err) {
      commit('SET_ERROR', err.message)
      throw err
    } finally {
      commit('SET_LOADING', false)
    }
  }
}

export const getters = {
  item: (state) => state.item,
  items: (state) => state.items,
  loading: (state) => state.loading,
  error: (state) => state.error
}