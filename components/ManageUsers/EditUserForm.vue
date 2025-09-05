<!-- components/ManageUsers/EditUserForm.vue -->
<template>
  <v-dialog v-model="dialog" persistent max-width="460px">
    <v-card class="rounded-xl">
      <!-- Header -->
      <v-card-title class="d-flex justify-space-between align-center pt-2 px-4">
        <span class="text-subtitle-1 font-weight-bold">ແກ້ໄຂຂໍ້ມູນຜູ້ໃຊ້</span>

        <v-btn icon variant="text" @click="closeDialog">
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </v-card-title>

      <v-card-text class="pt-0 pb-0">
        <v-container fluid class="pa-2">
          <v-form ref="form">
            <v-row dense>
              <!-- First Name + Last Name -->
              <v-col cols="6">
                <label>ຊື່</label>
                <v-text-field
                  v-model="user.firstName"
                  density="compact"
                  variant="outlined"
                  hide-details="auto"
                />
              </v-col>

              <v-col cols="6">
                <label>ນາມສະກຸນ</label>
                <v-text-field
                  v-model="user.lastName"
                  density="compact"
                  variant="outlined"
                  hide-details="auto"
                />
              </v-col>

              <!-- Gender -->
              <v-col cols="12">
                <label>ເພດ</label>
                <v-radio-group
                  v-model="user.gender"
                  row
                  density="compact"
                  class="mt-0"
                  hide-details="auto"
                >
                  <v-radio label="ຍິງ" value="female" />
                  <v-radio label="ຊາຍ" value="male" />
                </v-radio-group>
              </v-col>

              <!-- Province / District / Village -->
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

              <!-- Role -->
              <v-col cols="12">
                <label>ຕຳແໜ່ງ</label>
                <v-select
                  v-model="user.roleId"
                  :items="allRoles"
                  item-text="role_name"
                  item-value="role_id"
                  label="ເລືອກສິດທິ"
                  density="compact"
                  variant="outlined"
                  hide-details="auto"
                />
              </v-col>

              <!-- Phone -->
              <v-col cols="12">
                <label>ເບີໂທ</label>
                <v-text-field
                  v-model="user.phone"
                  density="compact"
                  variant="outlined"
                  hide-details="auto"
                />
              </v-col>
            </v-row>
          </v-form>
        </v-container>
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
          <span class="font-weight-bold text-grey-darken-1">ຍົກເລີກ</span>
        </v-btn>
        <v-btn
          @click="saveUser"
          color="#0A5182"
          variant="flat"
          class="px-6 ml-2 rounded-lg text-white"
          height="40px"
        >
          <span class="font-weight-bold">ບັນທຶກ</span>
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
import { mapGetters, mapActions } from "vuex";

export default {
  name: "EditUserForm",
  props: {
    value: { type: Boolean, required: true },
    editedUser: { type: Object, default: () => ({}) },
  },
  data() {
    return {
      dialog: this.value,
      user: {
        firstName: "",
        lastName: "",
        gender: "",
        provinceId: null,
        districtId: null,
        villageId: null,
        roleId: null,
        phone: "",
      },
    };
  },
  computed: {
    ...mapGetters({
      provinces: "address/provinces",
      districtsByProvinceId: "address/districtsByProvinceId",
      villagesByDistrictId: "address/villagesByDistrictId",
      allRoles: "roles/all",
    }),
    filteredDistricts() {
      if (!this.user.provinceId) return [];
      return this.districtsByProvinceId(this.user.provinceId);
    },
    filteredVillages() {
      if (!this.user.districtId) return [];
      return this.villagesByDistrictId(this.user.districtId);
    },
  },
  watch: {
    value(val) {
      this.dialog = val;
    },
    dialog(val) {
      if (!val) {
        this.resetForm();
      }
      this.$emit("input", val);
    },
    editedUser: {
      async handler(newUser) {
        // โหลด address ก่อนเสมอ
        await this.fetchAddresses();
        // โหลด roles แบบ async (ไม่ block)
        this.fetchRoles();

        if (newUser && Object.keys(newUser).length > 0) {
          const userData = { ...newUser };

          const provinceId = userData.provinceId;
          const districtId = userData.districtId;
          const villageId = userData.villageId;

          delete userData.provinceId;
          delete userData.districtId;
          delete userData.villageId;

          this.user = Object.assign({}, this.user, userData);

          if (provinceId) {
            this.user.provinceId = provinceId;
            await this.$nextTick();
          }
          if (districtId) {
            this.user.districtId = districtId;
            await this.$nextTick();
          }
          if (villageId) {
            this.user.villageId = villageId;
          }
        } else {
          this.resetForm();
        }
      },
      immediate: true,
      deep: true,
    },
    "user.provinceId"(newProvinceId, oldProvinceId) {
      if (newProvinceId !== oldProvinceId) {
        this.user.districtId = null;
        this.user.villageId = null;
      }
    },
    "user.districtId"(newDistrictId, oldDistrictId) {
      if (newDistrictId !== oldDistrictId) {
        this.user.villageId = null;
      }
    },
  },
  methods: {
    ...mapActions("roles", { fetchRoles: "fetchAll" }),
    ...mapActions("address", ["fetchAddresses"]),

    closeDialog() {
      this.dialog = false;
    },
    saveUser() {
      this.$emit("save", { ...this.user });
      this.closeDialog();
    },
    resetForm() {
      this.user = {
        firstName: "",
        lastName: "",
        gender: "",
        provinceId: null,
        districtId: null,
        villageId: null,
        roleId: null,
        phone: "",
      };
      if (this.$refs.form) {
        this.$refs.form.resetValidation();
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
