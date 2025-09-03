// store/employees.js
export const state = () => ({
  updateStatus: "idle", // idle | loading | success | error
  updateError: null,
});

export const mutations = {
  SET_UPDATE_STATUS(state, status) {
    state.updateStatus = status;
  },
  SET_UPDATE_ERROR(state, error) {
    state.updateError = error;
  },
};

export const actions = {
  // Action สำหรับอัปเดตข้อมูลพนักงาน
  async update({ commit }, employeeData) {
    commit("SET_UPDATE_STATUS", "loading");
    commit("SET_UPDATE_ERROR", null);

    try {
      if (!employeeData.employee_id) {
        throw new Error("Employee ID is required for update.");
      }

      // ✅ ใช้ employeeData แทน payload
      const response = await this.$axios.put(
        "/api/masterdata/update/employee/profile",
        employeeData
      );

      if (response.data && response.data.status === 200) {
        commit("SET_UPDATE_STATUS", "success");
        return true;
      } else {
        throw new Error(response.data.message || "Failed to update employee");
      }
    } catch (error) {
      console.error("Error updating employee:", error);
      const errorMessage =
        error.response?.data?.message || "เกิดข้อผิดพลาดในการอัปเดตข้อมูล";
      commit("SET_UPDATE_ERROR", errorMessage);
      commit("SET_UPDATE_STATUS", "error");
      return false;
    }
  },
};
