// store/authUser.js

export const namespaced = true;

export const state = () => ({
  // --- Existing State ---
  token: process.client ? localStorage.getItem("token") || null : null,
  user: process.client
    ? JSON.parse(localStorage.getItem("user")) || null
    : null,

  // --- State for Add User ---
  addUserStatus: "idle", // idle, loading, success, error
  addUserError: null,

  // --- State for Update User ---
  updateUserStatus: "idle", // idle, loading, success, error
  updateUserError: null,

  // --- ADDED: State for Delete User ---
  deleteUserStatus: "idle", // idle, loading, success, error
  deleteUserError: null,
});

export const mutations = {
  // --- Existing Mutations ---
  setToken(state, token) {
    state.token = token;
    if (process.client) {
      localStorage.setItem("token", token);
    }
  },
  setUser(state, user) {
    state.user = user;
    if (process.client) {
      localStorage.setItem("user", JSON.stringify(user));
    }
  },
  UPDATE_USER_PROFILE(state, updateProfileData) {
    if (state.user) {
      state.user = { ...state.user, ...updateProfileData };
      if (process.client) {
        localStorage.setItem("user", JSON.stringify(state.user));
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
        localStorage.setItem("user", JSON.stringify(updatedUser));
      }
    }
  },
  clearAuth(state) {
    state.token = null;
    state.user = null;
    if (process.client) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
  },

  // --- Mutations for Add User ---
  ADD_USER_PENDING(state) {
    state.addUserStatus = "loading";
    state.addUserError = null;
  },
  ADD_USER_SUCCESS(state) {
    state.addUserStatus = "success";
  },
  ADD_USER_FAILURE(state, error) {
    state.addUserStatus = "error";
    state.addUserError = error;
  },
  RESET_ADD_USER_STATUS(state) {
    state.addUserStatus = "idle";
    state.addUserError = null;
  },

  // --- Mutations for Update User ---
  UPDATE_USER_PENDING(state) {
    state.updateUserStatus = "loading";
    state.updateUserError = null;
  },
  UPDATE_USER_SUCCESS(state) {
    state.updateUserStatus = "success";
  },
  UPDATE_USER_FAILURE(state, error) {
    state.updateUserError = error;
  },
  RESET_UPDATE_USER_STATUS(state) {
    state.updateUserStatus = "idle";
    state.updateUserError = null;
  },

  // --- ADDED: Mutations for Delete User ---
  DELETE_USER_PENDING(state) {
    state.deleteUserStatus = "loading";
    state.deleteUserError = null;
  },
  DELETE_USER_SUCCESS(state) {
    state.deleteUserStatus = "success";
  },
  DELETE_USER_FAILURE(state, error) {
    state.deleteUserStatus = "error";
    state.deleteUserError = error;
  },
  RESET_DELETE_USER_STATUS(state) {
    state.deleteUserStatus = "idle";
    state.deleteUserError = null;
  },
};

export const actions = {
  // --- Login Action ---
  async login({ commit }, credentials) {
    try {
      const res = await this.$axios.$post("/api/login/user", credentials);
      if (res.accessToken) {
        commit("setToken", res.accessToken);
        commit("setUser", res.payload);
        return { success: true, data: res };
      }
      return { success: false, message: "Login failed" };
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || "Something went wrong";
      return { success: false, message: errorMessage };
    }
  },

  // --- Add User Action ---
  async addUser({ commit }, userData) {
    commit("ADD_USER_PENDING");
    try {
      const payload = {
        first_name: userData.firstName,
        last_name: userData.lastName,
        employee_password: userData.password,
        phone_number: userData.phone,
        role_id: userData.position,
      };
      const response = await this.$axios.$post("/api/add/user", payload);
      commit("ADD_USER_SUCCESS");
      return {
        success: true,
        message: response.message || "User created successfully",
      };
    } catch (err) {
      const errorMessage = err.response?.data?.message || "Failed to add user.";
      commit("ADD_USER_FAILURE", errorMessage);
      return { success: false, message: errorMessage };
    }
  },
  resetAddUserStatus({ commit }) {
    commit("RESET_ADD_USER_STATUS");
  },

  // --- Update User Action ---
async updateUser({ commit }, userData) {
    commit("UPDATE_USER_PENDING");
    try {
        const payload = {
        employee_id: userData.employee_id,
        first_name: userData.firstName,
        last_name: userData.lastName,
        gender: userData.gender,
        village_id: userData.villageId,
        role_id: userData.roleId,
        phone_number: userData.phone,
        employee_status_id: userData.employee_status_id,
      };
      console.log();

      const response = await this.$axios.$put("/api/update/user", payload);
      commit("UPDATE_USER_SUCCESS");
      return {
        success: true,
        message: response.message || "อัปเดตข้อมูลสำเร็จ",
      };
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || "เกิดข้อผิดพลาดในการอัปเดตข้อมูล";
      commit("UPDATE_USER_FAILURE", errorMessage);
      return { success: false, message: errorMessage };
    }
  },
  resetUpdateUserStatus({ commit }) {
    commit("RESET_UPDATE_USER_STATUS");
  },

  // --- ADDED: Delete User Action ---
  async deleteUser({ commit }, { employee_id, employee_password }) {
    commit("DELETE_USER_PENDING");
    try {
      const payload = {
        employee_id,
        employee_password,
      };

      // Axios requires wrapping the body in a `data` object for DELETE requests
      const response = await this.$axios.$delete("/api/delete/users", {
        data: payload,
      });

      commit("DELETE_USER_SUCCESS");
      return { success: true, message: response.message || "ລຶບຜູ້ໃຊ້ສຳເລັດ" };
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || "ເກີດຂໍ້ຜິດພາດໃນການລຶບຜູ້ໃຊ້";
      commit("DELETE_USER_FAILURE", errorMessage);
      return { success: false, message: errorMessage };
    }
  },

  resetDeleteUserStatus({ commit }) {
    commit("RESET_DELETE_USER_STATUS");
  },
};

export const getters = {
  // Getter for Add User
  addUserStatus: (state) => state.addUserStatus,
  addUserError: (state) => state.addUserError,

  // Getter for Update User
  updateUserStatus: (state) => state.updateUserStatus,

  // --- ADDED: Getters for Delete User ---
  deleteUserStatus: (state) => state.deleteUserStatus,
  deleteUserError: (state) => state.deleteUserError,
};
