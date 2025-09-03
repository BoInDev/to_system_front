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

// ... (state and mutations are the same)

export const actions = {
  async update({ commit }, employeeData) {
    commit("SET_UPDATE_STATUS", "loading");
    commit("SET_UPDATE_ERROR", null);

    try {
      if (!employeeData.employee_id) {
        throw new Error("Employee ID is required for update.");
      }

      // 1. ສົ່ງ request ໄປຫາ API
      // ຖ້າ API ຕອບກັບດ້ວຍ status 4xx ຫຼື 5xx, axios ຈະ throw error ໂດຍອັດຕະໂນມັດ
      await this.$axios.put("/api/masterdata/update/employee/profile", employeeData);

      // 2. ຖ້າ code ແລ່ນມາຮອດຈຸດນີ້ໄດ້, ສະແດງວ່າ request ສຳເລັດ (HTTP status 2xx)
      commit("SET_UPDATE_STATUS", "success");
      return true; // ສົ່ງຄ່າ true ກັບໄປບອກວ່າສຳເລັດ

    } catch (error) {
      // 3. catch block ຈະເຮັດວຽກເມື່ອມີ Network error ຫຼື API ຕອບກັບດ້ວຍ status 4xx/5xx
      console.error("Error updating employee. Full error object:", error);

      // ໃຊ້ error message ຈາກ response ຂອງ API ຖ້າມີ
      const errorMessage =
        error.response?.data?.message || "ເກີດຂໍ້ຜິດພາດໃນການອັບເດດຂໍ້ມູນ";

      commit("SET_UPDATE_ERROR", errorMessage);
      commit("SET_UPDATE_STATUS", "error");
      return false; // ສົ່ງຄ່າ false ກັບໄປບອກວ່າລົ້ມເຫຼວ
    }
  },
};
