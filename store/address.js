// FILE: store/address.js

export const state = () => ({
  provinces: [],
  districts: [],
  villages: [],
  loading: false,
  error: null,
});

export const mutations = {
  SET_LOADING(state, isLoading) { state.loading = isLoading; },
  SET_ERROR(state, error) { state.error = error; },
  SET_ADDRESSES(state, { provinces, districts, villages }) {
    state.provinces = provinces;
    state.districts = districts;
    state.villages = villages;
  },
};

export const actions = {
  async fetchAddresses({ commit, state }) {
    if (state.provinces.length > 0) return;
    commit("SET_LOADING", true);
    commit("SET_ERROR", null);

    try {
      const response = await this.$axios.post('/api/masterdata/dropdown/village/all');
      const flatAddressList = response.data?.data;

      if (!Array.isArray(flatAddressList) || flatAddressList.length === 0) {
        throw new Error("Invalid or empty address data from API");
      }

      // ✅ [Workaround Logic] สร้าง ID จำลองขึ้นมา
      const provincesMap = new Map();
      const districtsMap = new Map();
      const villages = [];

      let provinceIdCounter = 1;
      let districtIdCounter = 1;

      flatAddressList.forEach(item => {
        // --- สร้าง Province ID ---
        if (!provincesMap.has(item.province_name)) {
          provincesMap.set(item.province_name, {
            province_id: provinceIdCounter++, // สร้าง ID ใหม่
            province_name: item.province_name,
          });
        }
        const currentProvince = provincesMap.get(item.province_name);

        // --- สร้าง District ID ---
        const districtKey = `${item.province_name}_${item.district_name}`; // Key ที่ไม่ซ้ำกัน
        if (!districtsMap.has(districtKey)) {
          districtsMap.set(districtKey, {
            district_id: districtIdCounter++, // สร้าง ID ใหม่
            district_name: item.district_name,
            province_id: currentProvince.province_id, // อ้างอิง ID ของจังหวัดแม่
          });
        }
        const currentDistrict = districtsMap.get(districtKey);

        // --- เพิ่ม Village ---
        villages.push({
          village_id: item.village_id, // village_id มีมาอยู่แล้ว
          village_name: item.village_name,
          district_id: currentDistrict.district_id, // อ้างอิง ID ของอำเภอแม่
        });
      });

      // แปลง Map เป็น Array แล้ว commit
      commit("SET_ADDRESSES", {
        provinces: Array.from(provincesMap.values()),
        districts: Array.from(districtsMap.values()),
        villages: villages,
      });

    } catch (error) {
      console.error("Error fetching addresses:", error);
      commit("SET_ERROR", error.message || "Failed to fetch addresses");
    } finally {
      commit("SET_LOADING", false);
    }
  },
};

export const getters = {
  isLoading: (state) => state.loading,
  provinces: (state) => state.provinces,
  districtsByProvinceId: (state) => (provinceId) => {
    if (!provinceId) return [];
    return state.districts.filter(d => d.province_id === provinceId);
  },
  villagesByDistrictId: (state) => (districtId) => {
    if (!districtId) return [];
    return state.villages.filter(v => v.district_id === districtId);
  },
};
