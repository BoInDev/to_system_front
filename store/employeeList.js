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
  async updateUser({ commit, rootState }, userData) {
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

      // Check if the updated user is the current logged-in user
      const currentUser = rootState.authUser.user;
      if (currentUser && currentUser.employee_id === userData.employee_id) {
        // Update the current user's data in localStorage and store
        const updatedUser = {
          ...currentUser,
          first_name: userData.firstName,
          last_name: userData.lastName,
          role_id: userData.roleId,
        };
        
        // Update authUser store
        commit('authUser/UPDATE_USER_PROFILE', {
          first_name: userData.firstName,
          last_name: userData.lastName,
          role_id: userData.roleId,
        }, { root: true });
      }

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
