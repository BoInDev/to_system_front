// store/employeesList.js

// ✨ เพิ่มบรรทัดนี้เข้าไปด้านบนสุดของไฟล์ ✨
export const namespaced = true;

/**
 * Store Module สำหรับจัดการข้อมูลรายการพนักงานทั้งหมด
 * - ดึงข้อมูลพนักงานทั้งหมด (Fetch)
 * - เพิ่มพนักงานใหม่ (Add)
 * - (สามารถเพิ่มเติมการแก้ไขและลบได้ในอนาคต)
 */

export const state = () => ({
  // state สำหรับเก็บ 'รายการ' พนักงาน
  list: [],
  status: 'idle', // สถานะการดึงข้อมูล: idle, loading, success, error
  error: null,    // ข้อความ error จากการดึงข้อมูล

  // state สำหรับ 'การเพิ่ม' พนักงานใหม่โดยเฉพาะ
  // แยก state เพื่อไม่ให้กระทบกับการแสดงผล list หลัก
  addStatus: 'idle', // สถานะการเพิ่ม: idle, loading, success, error
  addError: null,
});

export const getters = {
  // Getters สำหรับ 'รายการ' พนักงาน
  all: (state) => state.list,
  status: (state) => state.status,
  error: (state) => state.error,

  // Getter สำหรับ 'การเพิ่ม' พนักงาน
  addStatus: (state) => state.addStatus,
  addError: (state) => state.addError,
};

export const mutations = {
  // Mutations สำหรับการดึงข้อมูล (Fetch)
  FETCH_REQUEST(state) {
    state.status = 'loading';
    state.error = null;
  },
  FETCH_SUCCESS(state, employees) {
    state.status = 'success';
    state.list = employees;
  },
  FETCH_FAILURE(state, error) {
    state.status = 'error';
    state.error = error;
  },

  // Mutations สำหรับการเพิ่มข้อมูล (Add)
  ADD_REQUEST(state) {
    state.addStatus = 'loading';
    state.addError = null;
  },
  ADD_SUCCESS(state) {
    state.addStatus = 'success';
  },
  ADD_FAILURE(state, error) {
    state.addStatus = 'error';
    state.addError = error;
  },

  // Mutation สำหรับ Reset สถานะการเพิ่มข้อมูล
  RESET_ADD_STATUS(state) {
    state.addStatus = 'idle';
    state.addError = null;
  },
};

export const actions = {
  /**
   * Action สำหรับดึงข้อมูลพนักงานทั้งหมดจาก API
   */
  async fetchAll({ commit }) {
    commit('FETCH_REQUEST');
    try {
      const response = await this.$axios.get('/api/employees');
      commit('FETCH_SUCCESS', response.data);
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to fetch employees.';
      commit('FETCH_FAILURE', errorMessage);
      throw error;
    }
  },

  /**
   * Action สำหรับเพิ่มพนักงานใหม่
   * @param {Object} employeeData - ข้อมูลพนักงานจากฟอร์ม (firstName, lastName, position)
   */
  async addEmployee({ commit, dispatch }, employeeData) {
    commit('ADD_REQUEST');
    try {
      const payload = {
        first_name: employeeData.firstName,
        last_name: employeeData.lastName,
        role_id: employeeData.role_id,
        address: employeeData.address || '',
        phone: employeeData.phone || '',
        email: employeeData.email || '',
      };
      const response = await this.$axios.post('/api/masterdata/add/employee', payload);
      commit('ADD_SUCCESS');
      // Refresh the employee list after successful addition
      await dispatch('fetchAll');
      return { success: true, message: 'Employee added successfully', data: response.data };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'An unexpected error occurred.';
      commit('ADD_FAILURE', errorMessage);
      return { success: false, message: errorMessage };
    }
  },

  /**
   * Action สำหรับ Reset สถานะของฟอร์มเพิ่มข้อมูล
   */
  resetAddStatus({ commit }) {
    commit('RESET_ADD_STATUS');
  },
};
