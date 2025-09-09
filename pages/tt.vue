<template>
  <v-container class="mt-16">
    <!-- Province -->
    <v-select
      v-model="selectedProvince"
      :items="provinces"
      item-text="province_name"
      item-value="province_id"
      label="Select Province"
      outlined dense
      hide-details
      @change="onProvinceChange"
    />

    <!-- District -->
    <v-select
      v-model="selectedDistrict"
      :items="districts"
      item-text="district_name"
      item-value="district_id"
      label="Select District"
      outlined dense
      hide-details
      :disabled="!selectedProvince"
      @change="onDistrictChange"
    />

    <!-- Village -->
    <v-select
      v-model="selectedVillage"
      :items="villages"
      item-text="village_name"
      item-value="village_id"
      label="Select Village"
      outlined dense
      hide-details
      :disabled="!selectedDistrict"
    />
  </v-container>
</template>

<script>
export default {
  data() {
    return {
      selectedProvince: null,
      selectedDistrict: null,
      selectedVillage: null,
    }
  },
  async fetch({ store }) {
    // Load addresses into Vuex
    await store.dispatch('address/fetchAddresses')
  },
  computed: {
    provinces() {
      return this.$store.getters['address/provinces']
    },
    districts() {
      return this.$store.getters['address/districtsByProvinceId'](this.selectedProvince)
    },
    villages() {
      return this.$store.getters['address/villagesByDistrictId'](this.selectedDistrict)
    },
  },
  methods: {
    onProvinceChange() {
      this.selectedDistrict = null
      this.selectedVillage = null
    },
    onDistrictChange() {
      this.selectedVillage = null
    },
  },
}
</script>
