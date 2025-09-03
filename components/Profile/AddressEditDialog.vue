<!-- componenets/profile/AddressEditDialog.vue -->
<template>
  <v-dialog :value="value" @input="$emit('input', $event)" max-width="600px" persistent>
    <v-card>
      <v-card-title><span class="text-h6">ແກ້ໄຂຂໍ້ມູນທີ່ຢູ່</span></v-card-title>
      <v-card-text>
        <v-container>
          <v-row>
            <v-col cols="12">
              <v-autocomplete v-model="editAddressForm.province" :items="provinces" :loading="isLoading" label="ແຂວງ" outlined dense no-data-text="ກຳລັງໂຫຼດ..."></v-autocomplete>
            </v-col>
            <v-col cols="12">
              <v-autocomplete v-model="editAddressForm.district" :items="districts" :disabled="!editAddressForm.province" label="ເມືອງ" outlined dense no-data-text="ກະລຸນາເລືອກແຂວງກ່ອນ"></v-autocomplete>
            </v-col>
            <v-col cols="12">
              <v-autocomplete v-model="editAddressForm.village" :items="villages" :disabled="!editAddressForm.district" label="ບ້ານ" outlined dense no-data-text="ກະລຸນາເລືอกເມືອງກ່ອນ"></v-autocomplete>
            </v-col>
          </v-row>
        </v-container>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="grey darken-1" text @click="close">ຍົກເລີກ</v-btn>
        <v-btn color="primary" @click="save">ບັນທຶກ</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default {
  props: {
    value: {
      type: Boolean,
      required: true,
    },
    initialData: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      editAddressForm: {
        province: null,
        district: null,
        village: null,
      },
    };
  },
  computed: {
    ...mapGetters('address', ['isLoading', 'provinces']),
    districts() {
      return this.$store.getters['address/districtsByProvince'](this.editAddressForm.province);
    },
    villages() {
      return this.$store.getters['address/villagesByDistrict'](
        this.editAddressForm.province,
        this.editAddressForm.district
      );
    },
  },
  watch: {
    // เมื่อ dialog เปิด, ให้ดึงข้อมูลมาเตรียมและ set ค่าเริ่มต้น
    value(isOpen) {
      if (isOpen) {
        this.fetchAddresses();
        this.editAddressForm = { ...this.initialData };
      }
    },
    'editAddressForm.province'() {
      this.editAddressForm.district = null;
      this.editAddressForm.village = null;
    },
    'editAddressForm.district'() {
      this.editAddressForm.village = null;
    },
  },
  methods: {
    ...mapActions('address', ['fetchAddresses']),
    close() {
      this.$emit('input', false);
    },
    save() {
      this.$emit('save', this.editAddressForm);
      this.close();
    },
  },
};
</script>
