<!-- components/Employee/AddEmployeeForm.vue -->
<template>
  <div>
    <v-dialog
      v-model="dialog"
      persistent
      max-width="600px"
      @keydown.esc="closeDialog"
    >
      <v-card>
        <v-card-title>
          <span class="text-h5">ເພີ່ມຂໍ້ມູນຜູ້ໃຊ້</span>
          <v-spacer></v-spacer>
          <v-btn icon @click="closeDialog">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-card-title>

        <v-card-text class="pt-2 pb-0">
          <v-container fluid class="pa-2">
            <v-alert v-if="saveError" type="error" dense text class="mb-4">
              {{ saveError }}
            </v-alert>

            <v-form ref="form" v-model="valid" lazy-validation>
              <v-row>
                <v-col cols="12">
                  <v-text-field
                    v-model="user.firstName"
                    label="ຊື່"
                    :rules="[rules.required]"
                    density="compact"
                    variant="outlined"
                    hide-details="auto"
                  />
                </v-col>
                <v-col cols="12">
                  <v-text-field
                    v-model="user.lastName"
                    label="ນາມສະກຸນ"
                    :rules="[rules.required]"
                    density="compact"
                    variant="outlined"
                    hide-details="auto"
                  />
                </v-col>
                <v-col cols="12" class="py-0">
                  <v-label>ເພດ</v-label>
                  <v-radio-group
                    v-model="user.gender_id"
                    inline
                    hide-details="auto"
                    row
                  >
                    <v-radio label="ຍິງ" :value="2"></v-radio>
                    <v-radio label="ຊາຍ" :value="1"></v-radio>
                  </v-radio-group>
                </v-col>

                <v-col cols="4">
                  <v-autocomplete
                    v-model="user.province_id"
                    :items="provinces"
                    item-text="province_name"
                    item-value="province_id"
                    label="ແຂວງ"
                    density="compact"
                    variant="outlined"
                    hide-details="auto"
                    :loading="addressLoading"
                    @update:model-value="onProvinceChange"
                    :rules="[rules.required]"
                  />
                </v-col>
                <v-col cols="4">
                  <v-autocomplete
                    v-model="user.district_id"
                    :items="districts"
                    item-text="district_name"
                    item-value="district_id"
                    label="ເມືອງ"
                    density="compact"
                    variant="outlined"
                    hide-details="auto"
                    :disabled="!user.province_id"
                    @update:model-value="onDistrictChange"
                    :rules="[rules.required]"
                  />
                </v-col>
                <v-col cols="4">
                  <v-autocomplete
                    v-model="user.village_id"
                    :items="villages"
                    item-text="village_name"
                    item-value="village_id"
                    label="ບ້ານ"
                    density="compact"
                    variant="outlined"
                    hide-details="auto"
                    :disabled="!user.district_id"
                    :rules="[rules.required]"
                  />
                </v-col>

                <v-col cols="12">
                  <v-select
                    v-model="user.position"
                    :items="allRoles"
                    item-text="role_name"
                    item-value="role_id"
                    label="ຕຳແໜ່ງ"
                    :rules="[rules.required]"
                    density="compact"
                    variant="outlined"
                    hide-details="auto"
                    :loading="rolesStatus === 'loading'"
                    :disabled="rolesStatus === 'loading'"
                    :error-messages="rolesError"
                  />
                </v-col>
                <v-col cols="6">
                  <v-text-field
                    v-model="user.phone"
                    label="ເບີໂທລະສັບ"
                    :rules="[rules.required, rules.phone]"
                    density="compact"
                    variant="outlined"
                    hide-details="auto"
                  />
                </v-col>
                <v-col cols="6">
                  <v-text-field
                    v-model="user.password"
                    label="ລະຫັດຜ່ານ"
                    :rules="[rules.required, rules.minLength(6)]"
                    :append-inner-icon="
                      showPassword ? 'mdi-eye' : 'mdi-eye-off'
                    "
                    :type="showPassword ? 'text' : 'password'"
                    @click:append-inner="showPassword = !showPassword"
                    density="compact"
                    variant="outlined"
                    hide-details="auto"
                  />
                </v-col>
              </v-row>
            </v-form>
          </v-container>
        </v-card-text>

        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="grey darken-1" text @click="closeDialog">ຍົກເລີກ</v-btn>
          <v-btn
            color="blue darken-1"
            variant="flat"
            :loading="addUserStatus === 'loading'"
            :disabled="!valid"
            @click="saveUser"
            >ບັນທຶກ</v-btn
          >
        </v-card-actions>
      </v-card>
    </v-dialog>

    <SuccessDialog v-model="showSuccessDialog" :message="successMessage" />
  </div>
</template>

<script>
import SuccessDialog from "~/components/Shared/SuccessDialog.vue";

export default {
  components: {
    SuccessDialog,
  },
  // 1. รับค่า `value` จาก v-model
  props: {
    value: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      valid: true,
      showPassword: false,
      saveError: null,
      user: this.getInitialUserData(),
      rules: {
        required: (value) => !!value || "ຈໍາເປັນຕ້ອງປ້ອນ",
        phone: (value) => /^[0-9\s+]+$/.test(value) || "ເບີໂທບໍ່ຖືກຕ້ອງ",
        minLength: (len) => (v) =>
          (v || "").length >= len || `ຢ່າງນ້ອຍ ${len} ໂຕອັກສອນ`,
      },
      showSuccessDialog: false,
      successMessage: "",
    };
  },
  computed: {
    // 2. สร้าง computed property `dialog` เพื่อเชื่อม props กับ v-dialog
    dialog: {
      get() {
        return this.value;
      },
      set(newValue) {
        // เมื่อมีการเปลี่ยนแปลงจากภายใน (เช่น กดปุ่มปิด) ให้ส่ง event 'input' กลับไปหาแม่
        this.$emit("input", newValue);
      },
    },
    // Vuex Getters
    allRoles() {
      return this.$store.getters["roles/all"];
    },
    rolesStatus() {
      return this.$store.getters["roles/status"];
    },
    rolesError() {
      return this.$store.getters["roles/error"];
    },
    addUserStatus() {
      return this.$store.getters["authUser/addUserStatus"];
    },
    addressLoading() {
      return this.$store.getters["address/isLoading"];
    },
    provinces() {
      return this.$store.getters["address/provinces"];
    },
    districts() {
      return this.$store.getters["address/districtsByProvinceId"](
        this.user.province_id
      );
    },
    villages() {
      return this.$store.getters["address/villagesByDistrictId"](
        this.user.district_id
      );
    },
  },
  watch: {
    // เมื่อ dialog เปิดขึ้นมา (ค่า value เปลี่ยนจาก false เป็น true) ให้โหลดข้อมูล
    value(isOpen) {
      if (isOpen) {
        this.prepareForm();
      }
    },
  },
  methods: {
    // Method ที่จะถูกเรียกเมื่อ dialog เปิด
    prepareForm() {
      this.resetForm();
      this.$store.dispatch("roles/fetchAll");
      this.$store.dispatch("address/fetchAddresses");
    },
    // Method สำหรับปิด Dialog
    closeDialog() {
      this.dialog = false; // การเซ็ตค่านี้จะไป trigger 'set' ใน computed property
    },
    getInitialUserData() {
      return {
        firstName: "",
        lastName: "",
        gender_id: 1,
        province_id: null,
        district_id: null,
        village_id: null,
        position: null,
        phone: "",
        password: "",
      };
    },
    resetForm() {
      if (this.$refs.form) this.$refs.form.resetValidation();
      this.user = this.getInitialUserData();
      this.saveError = null;
      this.$store.dispatch("authUser/resetAddUserStatus");
    },
    onProvinceChange() {
      this.user.district_id = null;
      this.user.village_id = null;
    },
    onDistrictChange() {
      this.user.village_id = null;
    },
    // Method สำหรับบันทึกข้อมูล
    async saveUser() {
      this.saveError = null;
      const isValid = await this.$refs.form.validate();
      if (!isValid) return;

      const result = await this.$store.dispatch("authUser/addUser", this.user);

      if (result.success) {
        this.closeDialog(); // ปิด Dialog
        this.successMessage = result.message || "ເພີ່ມຜູ້ໃຊ້ສຳເລັດ";
        this.showSuccessDialog = true;
        this.$emit("user-saved"); // 3. ส่ง event 'user-saved' กลับไปหาแม่
      } else {
        this.saveError = result.message;
      }
    },
  },
};
</script>

<style scoped>
.v-btn {
  text-transform: none;
  letter-spacing: normal;
}
</style>
