// //authUser.js

// export const state = {
//     token: null,
//     user: null

// }
// export const mutations = {
//     SET_TOKEN(state, token) {
//         state.token = token
//     },
//     SET_USER(state, user) {
//         state.user = user
//     }

// }

// export const actions = {
//     async login({ commit }, credentials) {
//         console.log('==============================', credentials);

//         try {
//             const res = await this.$axios.$post('/api/login/user', credentials)
//             if (res.accessToken) {
//                 //keep token
//                 commit('setToken', res.accessToken)
//                 commit('setUser', res.payload)

//                 // save token into the localStorage 
//                 localStorage.setItem('token', res.accessToken)
//                 return true
//             }
//             return false
//         } catch (err) {
//             console.error('logisssn error: ', err.response?.data || err.message)
//             return false
//         }

//     }

// }

// export const getters = {

// }
export const state = () => ({
  token: null,
  user: null
})

export const mutations = {
  setToken(state, token) {
    state.token = token
  },
  setUser(state, user) {
    state.user = user
  }
}

export const actions = {
  async login({ commit }, credentials) {
    try {
      const res = await this.$axios.$post('/api/login/user', credentials)

      if (res.accessToken) {
        // save token + user
        console.log(res.accessToken);
        
        commit('setToken', res.accessToken)
        commit('setUser', res.payload)

        localStorage.setItem('token', res.accessToken)
        return { success: true, data: res}
      }

      return { success: false, message: 'Login failed' }
    } catch (err) {
      console.error('login error: ', err.response?.data || err.message)

      // ดึงข้อความ error จาก API ถ้ามี
      const errorMessage = err.response?.data?.message || 'Something went wrong'
      return { success: false, message: errorMessage }
    }
  }
}
