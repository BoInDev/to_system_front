// store/employeeList.js
export const state = () => ({
  updateUserStatus: 'idle',
  updateUserError: null,
});

export const mutations = {
  SET_UPDATE_STATUS(state, status) {
    state.updateUserStatus = status;
  },
  SET_UPDATE_ERROR(state, error) {
    state.updateUserError = error;
  },
  RESET_UPDATE_STATUS(state) {
    state.updateUserStatus = 'idle';
    state.updateUserError = null;
  },
};

export const actions = {
  async updateUser({ commit }, userData) {
    commit('SET_UPDATE_STATUS', 'loading');
    commit('SET_UPDATE_ERROR', null);

    try {
      const payload = {
        employee_id: userData.employee_id,
        first_name: userData.firstName,
        last_name: userData.lastName,
        role_id: userData.roleId,
      };

      const response = await this.$axios.put('/api/masterdata/update/employee', payload);

      commit('SET_UPDATE_STATUS', 'success');
      return {
        success: true,
        message: response.data.message || 'User updated successfully',
      };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'An error occurred while updating the user.';
      commit('SET_UPDATE_STATUS', 'error');
      commit('SET_UPDATE_ERROR', errorMessage);

      return {
        success: false,
        message: errorMessage,
      };
    }
  },

  resetUpdateUserStatus({ commit }) {
    commit('RESET_UPDATE_STATUS');
  },
};
