<template>
  <v-dialog v-model="dialog" persistent max-width="460px">
    <v-card class="rounded-xl">
      <!-- Header -->
      <v-card-title class="d-flex justify-space-between align-center pt-2 px-4">
        <span class="text-subtitle-1 font-weight-bold">ເພີ່ມຂໍ້ມູນຜູ້ໃຊ້</span>
        <v-btn icon="mdi-close" variant="text" @click="closeDialog"></v-btn>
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
                >
                  <v-radio label="ຍິງ" value="female" />
                  <v-radio label="ຊາຍ" value="male" />
                </v-radio-group>
              </v-col>

              <!-- Village / District / Province -->
              <v-col cols="4">
                <v-select
                  v-model="user.village"
                  :items="villageList"
                  label="ບ້ານ"
                  density="compact"
                  variant="outlined"
                  hide-details="auto"
                />
              </v-col>
              <v-col cols="4">
                <v-select
                  v-model="user.district"
                  :items="districtList"
                  label="ເມືອງ"
                  density="compact"
                  variant="outlined"
                  hide-details="auto"
                />
              </v-col>
              <v-col cols="4">
                <v-select
                  v-model="user.province"
                  :items="provinceList"
                  label="ແຂວງ"
                  density="compact"
                  variant="outlined"
                  hide-details="auto"
                />
              </v-col>

              <!-- Position -->
              <v-col cols="12">
                <label>ຕຳແໜ່ງ</label>
                <v-select
                  v-model="user.position"
                  :items="positionList"
                  label="ເລືອກຕຳແໜ່ງ"
                  density="compact"
                  variant="outlined"
                  hide-details="auto"
                />
              </v-col>

              <!-- Phone + Password -->
              <v-col cols="6">
                <label>ເບີໂທ</label>
                <v-text-field
                  v-model="user.phone"
                  density="compact"
                  variant="outlined"
                  hide-details="auto"
                />
              </v-col>

              <v-col cols="6">
                <label>ລະຫັດ</label>
                <v-text-field
                  v-model="user.password"
                  :append-inner-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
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
export default {
  name: "AddUserForm",
  // props: {
  //   value: { type: Boolean, required: true },
  // },
  data() {
    return {
      dialog: this.value,
      showPassword: false,
      user: {
        firstName: "",
        lastName: "",
        gender: "",
        village: "",
        district: "",
        province: "",
        position: "",
        phone: "",
        password: "",
      },
      // Mock data
      provinceList: ["ວຽງຈັນ", "ຈຳປາສັກ", "ຫຼວງພຣະບາງ"],
      districtList: ["ໄຊເສດຖາ", "ຈັນທະບູລີ", "ສີໂຄດຕະບອງ"],
      villageList: ["ດົງໂດກ", "ຫາດຊາຍຟອງ", "ດົງປ່າແຫຼງ"],
      //
      positionList: ["ພະນັກງານ", "ຫົວໜ້າພະແນກ", "ຜູ້ຈັດການ", "ຜູ້ອຳນວຍການ"],
    };
  },
  watch: {
    value(val) {
      this.dialog = val;
    },
    dialog(val) {
      this.$emit("input", val);
    },
  },
  methods: {
    closeDialog() {
      this.dialog = false;
    },
    saveUser() {
      this.$emit("save", { ...this.user });
      this.closeDialog();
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
</style>
