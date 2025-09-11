// store/address.js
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
      const response = await this.$axios.post("/api/masterdata/dropdown/village/all");
      const flatAddressList = response.data?.data;

      if (!Array.isArray(flatAddressList) || flatAddressList.length === 0) {
        throw new Error("Invalid or empty address data from API");
      }

      const provincesMap = new Map();
      const districtsMap = new Map();
      const villages = [];

      let provinceIdCounter = 1;
      let districtIdCounter = 1;

      flatAddressList.forEach(item => {
        if (!provincesMap.has(item.province_name)) {
          provincesMap.set(item.province_name, {
            province_id: provinceIdCounter++,
            province_name: item.province_name,
          });
        }
        const currentProvince = provincesMap.get(item.province_name);

        const districtKey = `${item.province_name}_${item.district_name}`;
        if (!districtsMap.has(districtKey)) {
          districtsMap.set(districtKey, {
            district_id: districtIdCounter++,
            district_name: item.district_name,
            province_id: currentProvince.province_id,
          });
        }
        const currentDistrict = districtsMap.get(districtKey);

        villages.push({
          village_id: item.village_id,
          village_name: item.village_name,
          district_id: currentDistrict.district_id,
        });
      });

      commit("SET_ADDRESSES", {
        provinces: Array.from(provincesMap.values()),
        districts: Array.from(districtsMap.values()),
        villages,
      });
    } catch (error) {
      commit("SET_ERROR", error.message || "Failed to fetch addresses");
    } finally {
      commit("SET_LOADING", false);
    }
  },
};

export const getters = {
  isLoading: (state) => state.loading,
  provinces: (state) => state.provinces,
  districtsByProvinceId: (state) => (provinceId) =>
    state.districts.filter(d => d.province_id === provinceId),
  villagesByDistrictId: (state) => (districtId) =>
    state.villages.filter(v => v.district_id === districtId),
};
  