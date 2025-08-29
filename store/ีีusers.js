// store/users.js

export const state = () => ({
  users: [],
  loading: false,
  error: null,
});

export const getters = {
  allUsers: (state) => state.users,
  isLoading: (state) => state.loading,
  getError: (state) => state.error,
};

export const mutations = {
  SET_LOADING(state, status) {
    state.loading = status;
  },
  SET_ERROR(state, error) {
    state.error = error;
  },
  SET_USERS(state, users) {
    state.users = users;
  },
};

export const actions = {
  async fetchUsers({ commit }) {
    commit('SET_LOADING', true);
    commit('SET_ERROR', null);
    try {
      const responseData = await this.$axios.$get('/api/getAll/employee');
      if (responseData && responseData.success && Array.isArray(responseData.message)) {
        const usersWithId = responseData.message.map((user, index) => ({
          ...user,
          id: user.employee_id || `${user.phone_number}-${index}`,
        }));
        commit('SET_USERS', usersWithId);
      } else {
        throw new Error('Invalid API response format or no data found');
      }
    } catch (error) {
      console.error('Error in fetchUsers action:', error);
      commit('SET_ERROR', error.response?.data?.message || error.message);
      commit('SET_USERS', []);
    } finally {
      commit('SET_LOADING', false);
    }
  },
};
