<template>
  <v-row justify="center">
    <v-dialog
      v-model="dialog"
      persistent
      max-width="600px"
    >
      <v-card>
        <v-card-title>
          <span class="text-h5">User Profile</span>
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
              <!-- <v-col cols="12">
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
              </v-col> -->

              <!-- Village / District / Province -->
              <!-- <v-col cols="4">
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
              </v-col> -->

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
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn
            color="blue darken-1"
            text
            @click="dialog = false"
          >
            Close
          </v-btn>
          <v-btn
            color="blue darken-1"
            text
            @click="dialog = false"
          >
            Save
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-row>
</template>
<script>
  export default {
   data(){
    return{
      dialog: false,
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
      // provinceList: ["ວຽງຈັນ", "ຈຳປາສັກ", "ຫຼວງພຣະບາງ"],
      // districtList: ["ໄຊເສດຖາ", "ຈັນທະບູລີ", "ສີໂຄດຕະບອງ"],
      // villageList: ["ດົງໂດກ", "ຫາດຊາຍຟອງ", "ດົງປ່າແຫຼງ"],
      // //
      positionList: ["1", "2", "3", "4"],

    }
   }
  }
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
