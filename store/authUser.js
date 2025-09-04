// store/authUser.js
export const namespaced = true;
export const state = () => ({
  token: process.client ? localStorage.getItem('token') || null : null,
  user: process.client ? JSON.parse(localStorage.getItem('user')) || null : null
})

export const mutations = {
  setToken(state, token) {
    state.token = token
    if (process.client) {
      localStorage.setItem('token', token)
    }
  },
  setUser(state, user) {
    state.user = user
    if (process.client) {
      localStorage.setItem('user', JSON.stringify(user))
    }
  },
  UPDATE_USER_PROFILE(state,updateProfileData){
  if (state.user){
    state.user = {...state.user,...updateProfileData}
    if (process.client){
      localStorage.setItem('user',JSON.stringify(state.user))
    }
  }
  },
  //--------------------------------------------
  UPDATE_USER_ADDRESS(state, newAddressData) {
    if (state.user) {
      const updatedUser = {
        ...state.user,
        province_name: newAddressData.province,
        district_name: newAddressData.district,
        village_name: newAddressData.village,
        village_id: newAddressData.village_id,
    };
     state.user = updatedUser;

      if (process.client) {
        localStorage.setItem('user', JSON.stringify(updatedUser));
        console.log("localStorage updated with new address:", updatedUser);
      }
    }
  },

  clearAuth(state) {
    state.token = null
    state.user = null
    if (process.client) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    }
  }
}

export const actions = {
  async login({ commit }, credentials) {
    try {
      const res = await this.$axios.$post('/api/login/user', credentials)

      if (res.accessToken) {
        commit('setToken', res.accessToken)
        commit('setUser', res.payload)

        return { success: true, data: res }
      }

      return { success: false, message: 'Login failed' }
    } catch (err) {
      console.error('login error: ', err.response?.data || err.message)
      const errorMessage = err.response?.data?.message || 'Something went wrong'
      return { success: false, message: errorMessage }
    }
  }
}
