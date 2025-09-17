<template>
  <div>
    <v-dialog v-model="dialog" persistent max-width="460px">
      <v-card class="rounded-xl">
        <!-- Header -->
        <v-card-title
          class="d-flex justify-space-between align-center pt-2 px-4"
        >
          <span class="text-subtitle-1 font-weight-bold"
            >ແກ້ໄຂຂໍ້ມູນຜູ້ໃຊ້</span
          >
          <v-btn icon variant="text" @click="closeDialog">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-card-title>

        <v-card-text class="pt-0 pb-0">
          <v-alert v-if="saveError" type="error" dense text class="mb-3">
            {{ saveError }}
          </v-alert>

          <v-form ref="form">
            <v-row dense>
              <!-- First + Last Name -->
              <v-col cols="6">
                <v-text-field
                  v-model="user.firstName"
                  label="ຊື່"
                  density="compact"
                  variant="outlined"
                  hide-details="auto"
                />
              </v-col>
              <v-col cols="6">
                <v-text-field
                  v-model="user.lastName"
                  label="ນາມສະກຸນ"
                  density="compact"
                  variant="outlined"
                  hide-details="auto"
                />
              </v-col>

              <!-- Gender -->
              <v-col cols="12">
                <v-radio-group
                  v-model="user.gender_id"
                  row
                  density="compact"
                  hide-details="auto"
                >
                  <v-radio label="ຍິງ" :value="1" />
                  <v-radio label="ຊາຍ" :value="2" />
                </v-radio-group>
              </v-col>

              <!-- Address, Role, Phone -->
              <v-col cols="4">
                <v-select
                  v-model="user.provinceId"
                  :items="provinces"
                  item-text="province_name"
                  item-value="province_id"
                  label="ແຂວງ"
                  density="compact"
                  variant="outlined"
                  hide-details="auto"
                  @update:modelValue="onProvinceChange"
                />
              </v-col>
              <v-col cols="4">
                <v-select
                  v-model="user.districtId"
                  :items="filteredDistricts"
                  item-text="district_name"
                  item-value="district_id"
                  label="ເມືອງ"
                  density="compact"
                  variant="outlined"
                  hide-details="auto"
                  :disabled="!user.provinceId"
                  @update:modelValue="onDistrictChange"
                />
              </v-col>
              <v-col cols="4">
                <v-select
                  v-model="user.villageId"
                  :items="filteredVillages"
                  item-text="village_name"
                  item-value="village_id"
                  label="ບ້ານ"
                  density="compact"
                  variant="outlined"
                  hide-details="auto"
                  :disabled="!user.districtId"
                />
              </v-col>
              <v-col cols="12">
                <v-select
                  v-model="user.roleId"
                  :items="allRoles"
                  item-text="role_name"
                  item-value="role_id"
                  label="ຕຳແໜ່ງ"
                  density="compact"
                  variant="outlined"
                  hide-details="auto"
                />
              </v-col>
              <v-col cols="12">
                <v-text-field
                  v-model="user.phone"
                  label="ເບີໂທ"
                  density="compact"
                  variant="outlined"
                  hide-details="auto"
                />
              </v-col>
            </v-row>
          </v-form>
        </v-card-text>

        <!-- Buttons -->
        <v-card-actions class="justify-end pa-2">
          <v-btn
            @click="closeDialog"
            variant="flat"
            color="grey-lighten-2"
            class="px-6 rounded-lg"
            height="40px"
          >
            ຍົກເລີກ
          </v-btn>
          <v-btn
            :loading="updateUserStatus === 'loading'"
            @click="saveUser"
            color="#0A5182"
            variant="flat"
            class="px-6 ml-2 rounded-lg text-white"
            height="40px"
          >
            ບັນທຶກ
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
export default {
  name: "EditUserForm",
  props: {
    value: { type: Boolean, required: true },
    editedUser: { type: Object, default: () => ({}) },
  },
  data() {
    return {
      dialog: this.value,
      user: this.getEmptyUser(), // เริ่มต้นด้วย user ที่ว่างเปล่า
      saveError: null,
      _isOpening: false,
    };
  },
  created() {
    this.$store.dispatch("address/fetchAddresses");
    this.$store.dispatch("roles/fetchAll");
  },
  computed: {
    provinces() {
      return this.$store.getters["address/provinces"];
    },
    filteredDistricts() {
      return this.user.provinceId
        ? this.$store.getters["address/districtsByProvinceId"](
            this.user.provinceId
          )
        : [];
    },
    filteredVillages() {
      return this.user.districtId
        ? this.$store.getters["address/villagesByDistrictId"](
            this.user.districtId
          )
        : [];
    },
    allRoles() {
      return this.$store.getters["roles/all"];
    },
    updateUserStatus() {
      return this.$store.getters["authUser/updateUserStatus"];
    },
  },
  watch: {
    value(val) {
      this.dialog = val;
    },
    dialog(val) {
      if (val) {
        if (this._isOpening) return;
        this._isOpening = true;
        // เมื่อ dialog เปิด (val === true)
        // ใช้ $nextTick เพื่อรอให้ DOM และข้อมูล computed พร้อม
        this.$nextTick(() => {
          this.populateForm();
          setTimeout(() => { this._isOpening = false; }, 0);
        });
      } else {
        // เมื่อ dialog ปิด (val === false)
        this.resetForm(); // เรียกใช้ resetForm ที่นี่
      }
      this.$emit("input", val);
    },
  },
  methods: {
    populateForm() {
      const newUser = this.editedUser;
      if (newUser && newUser.employee_id) {
        this.user = {
          employee_id: newUser.employee_id,
          firstName: newUser.first_name || "",
          lastName: newUser.last_name || "",
          gender_id: newUser.gender_id ? Number(newUser.gender_id) : 1,
          provinceId: newUser.province_id ? Number(newUser.province_id) : null,
          districtId: newUser.district_id ? Number(newUser.district_id) : null,
          villageId: newUser.village_id ? Number(newUser.village_id) : null,
          roleId: newUser.role_id ? Number(newUser.role_id) : null,
          phone: newUser.phone_number || "",
          employee_status_id: newUser.employee_status_id ? Number(newUser.employee_status_id) : 1,
        };
      } else {
        this.user = this.getEmptyUser();
      }
    },
    onProvinceChange() {
      this.user.districtId = null;
      this.user.villageId = null;
    },
    onDistrictChange() {
      this.user.villageId = null;
    },
    closeDialog() {
      this.dialog = false;
    },
    async saveUser() {
      this.saveError = null;
      const result = await this.$store.dispatch(
        "authUser/updateUser",
        this.user
      );
      if (result.success) {
        // Check if the updated user is the current logged-in user
        const currentUser = this.$store.state.authUser.user;
        if (currentUser && currentUser.employee_id === this.user.employee_id) {
          // Update the current user's data in localStorage and store
          this.$store.commit('authUser/UPDATE_USER_PROFILE', {
            first_name: this.user.firstName,
            last_name: this.user.lastName,
            role_id: this.user.roleId,
            phone_number: this.user.phone,
            gender_id: this.user.gender_id,
          });
        }
        
        this.closeDialog();
        this.$emit("user-updated");
      } else {
        this.saveError = result.message;
      }
    },
    resetForm() {
      this.saveError = null;
      this.$store.dispatch("authUser/resetUpdateUserStatus");
      if (this.$refs.form) this.$refs.form.resetValidation();

      // --- จุดที่แก้ไข ---
      // เพิ่มบรรทัดนี้เพื่อล้างข้อมูลผู้ใช้เก่าออกไป
      this.user = this.getEmptyUser();
      // --------------------

    },
    getEmptyUser() {
      return {
        firstName: "",
        lastName: "",
        gender_id: 1,
        provinceId: null,
        districtId: null,
        villageId: null,
        roleId: null,
        phone: "",
        employee_status_id: 1,
      };
    },
  },
};
</script>

<style scoped>
.v-btn {
  text-transform: none;
  letter-spacing: normal;
}
.text-white {
  color: white !important;
}
label {
  display: block;
  margin-bottom: 2px;
  font-size: 0.875rem;
  color: rgba(0, 0, 0, 0.6);
}
.v-radio-group {
  padding-top: 0;
}
</style>
