<!-- componenets/profile/AddressEditDialog.vue -->
<template>
  <v-dialog
    :value="value"
    @input="$emit('input', $event)"
    max-width="600px"
    persistent
  >
    <v-card>
      <v-card-title
        ><span class="text-h6">ແກ້ໄຂຂໍ້ມູນທີ່ຢູ່</span></v-card-title
      >
      <v-card-text>
        <v-container>
          <v-row>
            <v-col cols="12">
              <v-autocomplete
                v-model="editAddressForm.province_id"
                :items="provinces"
                :loading="isLoading"
                label="ແຂວງ"
                outlined
                dense
                no-data-text="ກຳລັງໂຫຼດ..."
                item-text="province_name"
                item-value="province_id"
              ></v-autocomplete>
            </v-col>
            <v-col cols="12">
              <!-- ✅ [แก้ไข] เปลี่ยน disabled condition -->
              <v-autocomplete
                v-model="editAddressForm.district_id"
                :items="districts"
                :disabled="!editAddressForm.province_id"
                label="ເມືອງ"
                outlined
                dense
                no-data-text="ກະລຸນາເລືອກແຂວງກ່ອນ"
                item-text="district_name"
                item-value="district_id"
              ></v-autocomplete>
            </v-col>
            <v-col cols="12">
              <!-- ✅ [แก้ไข] เปลี่ยน disabled condition -->
              <v-autocomplete
                v-model="editAddressForm.village_id"
                :items="villages"
                :disabled="!editAddressForm.district_id"
                label="ບ້ານ"
                outlined
                dense
                no-data-text="ກະລຸນາເລືอกເມືອງກ່ອນ"
                item-text="village_name"
                item-value="village_id"
              ></v-autocomplete>
            </v-col>
          </v-row>
        </v-container>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="grey darken-1" text @click="close">ຍົກເລີກ</v-btn>
        <v-btn color="primary" @click="save" :disabled="!editAddressForm.village_id">ບັນທຶກ</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
import { mapGetters, mapActions } from "vuex";

export default {
  props: {
    value: { type: Boolean, required: true },
    initialData: { type: Object, required: true },
  },
  data() {
    return {
      editAddressForm: {
        province_id: null,
        district_id: null,
        village_id: null,
      },
    };
  },
  computed: {
    ...mapGetters("address", ["isLoading", "provinces"]),
    districts() {
      return this.$store.getters['address/districtsByProvinceId'](this.editAddressForm.province_id);
    },
    villages() {
      return this.$store.getters['address/villagesByDistrictId'](this.editAddressForm.district_id);
    },
  },
  // ✅ [แก้ไข] เปลี่ยน watch ทั้งหมด
  watch: {
    value(isOpen) {
      if (isOpen) {
        this.fetchAddresses();
        this.editAddressForm.province_id = this.initialData.province_id || null;
        this.editAddressForm.district_id = this.initialData.district_id || null;
        this.editAddressForm.village_id = this.initialData.village_id || null;
      }
    },
    "editAddressForm.province_id"() {
      this.editAddressForm.district_id = null;
      this.editAddressForm.village_id = null;
    },
    "editAddressForm.district_id"() {
      this.editAddressForm.village_id = null;
    },
  },
  methods: {
    ...mapActions("address", ["fetchAddresses"]),
    close() {
      this.$emit("input", false);
    },
    save() {
      const selectedProvince = this.provinces.find(p => p.province_id === this.editAddressForm.province_id);
      const selectedDistrict = this.districts.find(d => d.district_id === this.editAddressForm.district_id);
      const selectedVillage = this.villages.find(v => v.village_id === this.editAddressForm.village_id);

      if (!selectedVillage) {
        alert("ເກີດຂໍ້ຜິດພາດໃນການບັນທຶກຂໍ້ມູນ");
        return;
      }

      const payloadToEmit = {
        village_id: selectedVillage.village_id,
        village: selectedVillage.village_name,
        district: selectedDistrict ? selectedDistrict.district_name : '',
        province: selectedProvince ? selectedProvince.province_name : '',
      };

      this.$emit("save", payloadToEmit);
      this.close();
    },
  },
};
</script>
