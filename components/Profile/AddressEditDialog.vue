<!-- componenets/profile/AddressEditDialog.vue -->
<template>
  <!-- ... Your template is correct, no changes needed here ... -->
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
      // ✅ [แก้ไข] เพิ่มการป้องกัน error ถ้า provinces ยังไม่โหลด
      if (!this.provinces.length || !this.editAddressForm.province_id) return [];
      return this.$store.getters['address/districtsByProvinceId'](this.editAddressForm.province_id);
    },
    villages() {
      // ✅ [แก้ไข] เพิ่มการป้องกัน error
      if (!this.districts.length || !this.editAddressForm.district_id) return [];
      return this.$store.getters['address/villagesByDistrictId'](this.editAddressForm.district_id);
    },
  },
  // ✅ [แก้ไข] เปลี่ยน watch ทั้งหมด
  watch: {
    // ใช้ async/await เพื่อรอให้ fetchAddresses ทำงานเสร็จก่อน
    async value(isOpen) {
      if (isOpen) {
        // 1. เรียกข้อมูลที่อยู่ทั้งหมด (ถ้ายังไม่มี)
        await this.fetchAddresses();

        // 2. ถ้ามีข้อมูลเริ่มต้น (initialData) และมี village_id
        if (this.initialData && this.initialData.village_id) {
          const allVillages = this.$store.state.address.villages;
          const allDistricts = this.$store.state.address.districts;
          const allProvinces = this.$store.state.address.provinces;

          // 3. ค้นหาข้อมูลบ้านปัจจุบันจาก village_id
          const currentVillage = allVillages.find(v => v.village_id === this.initialData.village_id);
          if (currentVillage) {
            // 4. ถ้าเจอบ้าน, ให้ค้นหาเมืองที่เกี่ยวข้องจาก district_id ของบ้าน
            const currentDistrict = allDistricts.find(d => d.district_id === currentVillage.district_id);
            if (currentDistrict) {
              // 5. ถ้าเจอเมือง, ให้ค้นหาแขวงที่เกี่ยวข้องจาก province_id ของเมือง
              const currentProvince = allProvinces.find(p => p.province_id === currentDistrict.province_id);

              // 6. ตั้งค่า ID ทั้งหมดให้กับฟอร์ม เพื่อให้ Dropdown แสดงผลถูกต้อง
              if (currentProvince) {
                this.editAddressForm.province_id = currentProvince.province_id;
              }
              this.editAddressForm.district_id = currentDistrict.district_id;
            }
            this.editAddressForm.village_id = currentVillage.village_id;
          }
        } else {
            // ถ้าไม่มีข้อมูลเริ่มต้น ให้เคลียร์ฟอร์ม
            this.editAddressForm.province_id = null;
            this.editAddressForm.district_id = null;
            this.editAddressForm.village_id = null;
        }
      }
    },
    // Watchers ส่วนนี้ถูกต้องแล้ว ไม่ต้องแก้ไข
    "editAddressForm.province_id"(newVal, oldVal) {
      // Clear district and village only if province is actually changed by user
      if (newVal !== oldVal) {
        this.editAddressForm.district_id = null;
        this.editAddressForm.village_id = null;
      }
    },
    "editAddressForm.district_id"(newVal, oldVal) {
      // Clear village only if district is actually changed by user
      if (newVal !== oldVal) {
        this.editAddressForm.village_id = null;
      }
    },
  },
  methods: {
    ...mapActions("address", ["fetchAddresses"]),
    close() {
      this.$emit("input", false);
    },
    save() {
      const selectedProvince = this.provinces.find(p => p.province_id === this.editAddressForm.province_id);
      const selectedDistrict = this.$store.state.address.districts.find(d => d.district_id === this.editAddressForm.district_id);
      const selectedVillage = this.$store.state.address.villages.find(v => v.village_id === this.editAddressForm.village_id);

      if (!selectedVillage || !selectedDistrict || !selectedProvince) {
        alert("ເກີດຂໍ້ຜິດພາດໃນການບັນທຶກຂໍ້ມູນ, ກະລຸນາເລືອກທີ່ຢູ່ໃຫ້ຄົບຖ້ວນ.");
        return;
      }

      const payloadToEmit = {
        village_id: selectedVillage.village_id,
        village: selectedVillage.village_name,
        district: selectedDistrict.district_name,
        province: selectedProvince.province_name,
      };

      this.$emit("save", payloadToEmit);
      this.close();
    },
  },
};
</script>
