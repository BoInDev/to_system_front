// store/authUser.js
export const namespaced = true;

export const state = () => ({
  token: process.client ? localStorage.getItem('token') || null : null,
  user: process.client ? JSON.parse(localStorage.getItem('user')) || null : null,

  addUserStatus: 'idle',
  addUserError: null,

  updateUserStatus: 'idle',
  updateUserError: null,

  deleteUserStatus: 'idle',
  deleteUserError: null,
});

export const mutations = {
  setToken(state, token) {
    state.token = token;
    if (process.client) {
      localStorage.setItem('token', token);
    }
  },
  setUser(state, user) {
    state.user = user;
    if (process.client) {
      localStorage.setItem('user', JSON.stringify(user));
    }
  },
  UPDATE_USER_PROFILE(state, updateProfileData) {
    if (state.user) {
      state.user = { ...state.user, ...updateProfileData };
      if (process.client) {
        localStorage.setItem('user', JSON.stringify(state.user));
      }
    }
  },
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
      }
    }
  },


  UPDATE_USER_IMAGE(state, imageUrl) {
    if (state.user) {
      const updatedUser = { ...state.user, profile_image_url: imageUrl };
      state.user = updatedUser;
      if (process.client) {
        localStorage.setItem('user', JSON.stringify(updatedUser));
      }
    }
  },

  clearAuth(state) {
    state.token = null;
    state.user = null;
    if (process.client) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  },

  // --- CRUD User Status Mutations ---
  ADD_USER_PENDING(state) {
    state.addUserStatus = 'loading';
    state.addUserError = null;
  },
  ADD_USER_SUCCESS(state) {
    state.addUserStatus = 'success';
  },
  ADD_USER_FAILURE(state, error) {
    state.addUserStatus = 'error';
    state.addUserError = error;
  },
  RESET_ADD_USER_STATUS(state) {
    state.addUserStatus = 'idle';
    state.addUserError = null;
  },
  UPDATE_USER_PENDING(state) {
    state.updateUserStatus = 'loading';
    state.updateUserError = null;
  },
  UPDATE_USER_SUCCESS(state) {
    state.updateUserStatus = 'success';
  },
  UPDATE_USER_FAILURE(state, error) {
    state.updateUserStatus = 'error';
    state.updateUserError = error;
  },
  RESET_UPDATE_USER_STATUS(state) {
    state.updateUserStatus = 'idle';
    state.updateUserError = null;
  },
  DELETE_USER_PENDING(state) {
    state.deleteUserStatus = 'loading';
    state.deleteUserError = null;
  },
  DELETE_USER_SUCCESS(state) {
    state.deleteUserStatus = 'success';
  },
  DELETE_USER_FAILURE(state, error) {
    state.deleteUserError = error;
  },
  RESET_DELETE_USER_STATUS(state) {
    state.deleteUserStatus = 'idle';
    state.deleteUserError = null;
  },
};

export const actions = {
  async login({ commit }, credentials) {
    try {
      const res = await this.$axios.$post('/api/login/user', credentials);
      if (res.accessToken) {
        commit('setToken', res.accessToken);
        commit('setUser', res.payload);
        return { success: true, data: res };
      }
      return { success: false, message: 'Login failed' };
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Something went wrong';
      return { success: false, message: errorMessage };
    }
  },

  async uploadProfileImage({ commit }, file) {
    try {
      const formData = new FormData();
      formData.append('image', file);
      const response = await this.$axios.put('/api/upload/image', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      if (response.data && response.data.resultCode === 'success') {
        const { imagePath } = response.data;
        commit('UPDATE_USER_IMAGE', imagePath);
        return { success: true };
      } else {
        const errorMessage = response.data.message || 'Image upload failed on server.';
        return { success: false, message: errorMessage };
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Error uploading profile image.';
      console.error('Error in uploadProfileImage action:', err);
      return { success: false, message: errorMessage };
    }
  },

  async addUser({ commit }, userData) {
    commit('ADD_USER_PENDING');
    try {
      const payload = {
        first_name: userData.firstName,
        last_name: userData.lastName,
        gender_id: userData.gender_id,
        employee_password: userData.password,
        phone_number: userData.phone,
        role_id: userData.position,
        village_id: userData.village_id,
      };
      const response = await this.$axios.$post('/api/add/user', payload);
      commit('ADD_USER_SUCCESS');
      return { success: true, message: response.message || "User created successfully" };
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to add user.';
      commit('ADD_USER_FAILURE', errorMessage);
      return { success: false, message: errorMessage };
    }
  },
  resetAddUserStatus({ commit }) {
    commit('RESET_ADD_USER_STATUS');
  },

  async updateUser({ commit }, userData) {
    commit('UPDATE_USER_PENDING');
    try {
      const payload = {
        employee_id: userData.employee_id,
        first_name: userData.firstName,
        last_name: userData.lastName,
        gender_id: userData.gender_id,
        phone_number: userData.phone,
        role_id: userData.roleId,
        village_id: userData.villageId,
        employee_status_id: userData.employee_status_id,
      };
      const response = await this.$axios.$put(`/api/update/user`, payload);
      commit('UPDATE_USER_SUCCESS');
      return { success: true, message: response.message || "อัปเดตข้อมูลสำเร็จ" };
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'เกิดข้อผิดพลาดในการอัปเดตข้อมูล';
      commit('UPDATE_USER_FAILURE', errorMessage);
      return { success: false, message: errorMessage };
    }
  },
  resetUpdateUserStatus({ commit }) {
    commit('RESET_UPDATE_USER_STATUS');
  },

  async deleteUser({ commit }, { employee_id, employee_password }) {
    commit('DELETE_USER_PENDING');
    try {
      const payload = { employee_id, employee_password };
      const response = await this.$axios.$delete('/api/delete/users', { data: payload });
      commit('DELETE_USER_SUCCESS');
      return { success: true, message: response.message || "ລຶບຜູ້ໃຊ້ສຳເລັດ" };
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'ເກີດຂໍ້ຜິດພາດໃນການລຶບຜູ້ໃຊ້';
      commit('DELETE_USER_FAILURE', errorMessage);
      return { success: false, message: errorMessage };
    }
  },
  resetDeleteUserStatus({ commit }) {
    commit('RESET_DELETE_USER_STATUS');
  },
};

export const getters = {
  addUserStatus: (state) => state.addUserStatus,
  addUserError: (state) => state.addUserError,
  updateUserStatus: (state) => state.updateUserStatus,
  deleteUserStatus: (state) => state.deleteUserStatus,
  deleteUserError: (state) => state.deleteUserError,
};
