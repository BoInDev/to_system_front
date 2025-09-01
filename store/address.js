// store/address.js

// --- State, Mutations (เหมือนเดิม) ---
export const state = () => ({
  addressHierarchy: {},
  loading: false,
  error: null,
});

export const mutations = {
  SET_LOADING(state, isLoading) {
    state.loading = isLoading;
  },
  SET_ERROR(state, error) {
    state.error = error;
  },
  SET_ADDRESS_HIERARCHY(state, hierarchy) {
    state.addressHierarchy = hierarchy;
  },
};

// --- Actions (ส่วนที่แก้ไข) ---
export const actions = {
  async fetchAddresses({ commit, state }) {
    if (Object.keys(state.addressHierarchy).length > 0) return;

    commit("SET_LOADING", true);
    commit("SET_ERROR", null);

    try {
      const response = await this.$axios.post('/api/masterdata/dropdown/village/all')

      // ================================================================
      //    DEBUGGING POINT: แสดง Body ทั้งหมดที่ Server ส่งกลับมา
      // ================================================================
      console.log("Server Response Body (Status 200 OK):", response.data);

      // ---- การป้องกันที่ 1: ใช้ Optional Chaining (?.) ----
      // หาก `response.data` ไม่มี key `data`, flatAddressList จะเป็น `undefined` แทนที่จะเกิด error
      const flatAddressList = response.data?.data;

      // ---- การป้องกันที่ 2: ตรวจสอบว่าเป็น Array ที่มีข้อมูลหรือไม่ ----
      // ตรวจสอบอย่างเข้มงวดว่า flatAddressList เป็น Array และมีสมาชิกอย่างน้อย 1 ตัว
      if (!Array.isArray(flatAddressList) || flatAddressList.length === 0) {
        console.warn(
          "Data received from server is not a valid array or is empty."
        );
        commit("SET_ADDRESS_HIERARCHY", {}); // ตั้งค่าข้อมูลเป็นว่าง
        // ไม่ต้อง return ก็ได้ เพราะจะไป finally ต่อ
      } else {
        // ถ้าผ่านการตรวจสอบทั้งหมดแล้ว จึงนำไปประมวลผล
        const hierarchy = flatAddressList.reduce((accumulator, currentItem) => {
          const { province_name, district_name, village_name } = currentItem;
          if (!accumulator[province_name]) accumulator[province_name] = {};
          if (!accumulator[province_name][district_name])
            accumulator[province_name][district_name] = [];
          accumulator[province_name][district_name].push(village_name);
          return accumulator;
        }, {});

        commit("SET_ADDRESS_HIERARCHY", hierarchy);
      }
    } catch (error) {
      // Catch block สำหรับจัดการ HTTP Status ที่ไม่ใช่ 2xx (เช่น 401, 404, 500)
      console.error("An error occurred in the API request:", error);

      if (error.response) {
        const statusCode = error.response.status;
        const responseData = error.response.data;
        console.error(
          `Server responded with Error Status ${statusCode}:`,
          responseData
        );

        const errorMessage =
          responseData?.message || `Request failed with status ${statusCode}`;
        commit("SET_ERROR", errorMessage);
      } else {
        commit("SET_ERROR", "A network or unknown error occurred.");
      }
    } finally {
      commit("SET_LOADING", false);
    }
  },
};

// --- Getters (เหมือนเดิม) ---
export const getters = {
  isLoading: (state) => state.loading,
  provinces: (state) => Object.keys(state.addressHierarchy),
  districtsByProvince: (state) => (provinceName) => {
    if (!provinceName || !state.addressHierarchy[provinceName]) return [];
    return Object.keys(state.addressHierarchy[provinceName]);
  },
  villagesByDistrict: (state) => (provinceName, districtName) => {
    if (
      !provinceName ||
      !districtName ||
      !state.addressHierarchy[provinceName]?.[districtName]
    )
      return [];
    return state.addressHierarchy[provinceName][districtName];
  },
};
