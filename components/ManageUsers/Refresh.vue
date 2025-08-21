<!-- @/components/ManageUsers/Refresh.vue -->
<template>
  <!-- ປ່ຽນ v-model="dialog" ມາໃຊ້ :value="value" ເພື່ອຮັບຄ່າຈາກ props -->
  <v-dialog :value="value" @input="closeDialog" persistent max-width="400px">
    <v-card>
      <v-card-title class="headline-center">
        <!-- ເພີ່ມຊື່ user ເພື່ອໃຫ້ຮູ້ວ່າກຳລັງປ່ຽນລະຫັດຂອງໃຜ -->
        ປ່ຽນລະຫັດຜ່ານຂອງ {{ user ? user.fullname : "" }}
      </v-card-title>

      <v-card-text>
        <v-container>
          <v-form>
            <!-- ช่องใส่รหัสผ่านใหม่ -->
            <v-text-field
              v-model="password"
              :append-icon="show1 ? 'mdi-eye-off' : 'mdi-eye'"
              :type="show1 ? 'text' : 'password'"
              label="ລະຫັດຜ່ານໃໝ່"
              prepend-inner-icon="mdi-lock-outline"
              outlined
              dense
              @click:append="show1 = !show1"
            ></v-text-field>

            <!-- ช่องยืนยันรหัสผ่าน -->
            <v-text-field
              v-model="passwordConfirm"
              :append-icon="show2 ? 'mdi-eye-off' : 'mdi-eye'"
              :type="show2 ? 'text' : 'password'"
              label="ຢືນຢັນລະຫັດຜ່ານໃໝ່"
              prepend-inner-icon="mdi-lock-outline"
              outlined
              dense
              @click:append="show2 = !show2"
            ></v-text-field>
          </v-form>
        </v-container>
      </v-card-text>

      <v-card-actions class="pb-4 px-6">
        <!-- ปุ่มยกเลิก -->
        <v-btn
          @click="closeDialog"
          large
          elevation="0"
          color="grey lighten-2"
          class="flex-grow-1 mr-2"
        >
          ຍົກເລີກ
        </v-btn>

        <v-btn
          @click="savePassword"
          color="#0A5182"
          large
          elevation="0"
          class="flex-grow-1 ml-2 font-weight-bold white--text"
        >
          ບັນທຶກ
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  // 1. ຮັບ props ຈາກ Component ແມ່
  props: {
    // value ຈະຖືກໃຊ້ກັບ v-model ເພື່ອຄວບຄຸມການເປີດ/ປິດ
    value: {
      type: Boolean,
      default: false,
    },
    // ຮັບຂໍ້ມູນ user ທີ່ຖືກເລືອກ
    user: {
      type: Object,
      default: null,
    },
  },
  data() {
    return {
      // 2. ລຶບ state 'dialog' ອອກ, ເພາະເຮົາຈະໃຊ້ props 'value' ແທນ
      show1: false,
      show2: false,
      password: "",
      passwordConfirm: "",
    };
  },
  methods: {
    // 3. ປ່ຽນ method closeDialog ໃຫ້ emit event 'input' ແທນ
    // ເພື່ອໃຫ້ v-model ຢູ່ component ແມ່ເຮັດວຽກ
    closeDialog() {
      this.$emit("input", false); // ສົ່ງຄ່າ false ກັບໄປໃຫ້ v-model
      this.resetForm(); // ລ້າງຄ່າໃນฟอร์ม
    },
    savePassword() {
      // ຂຽນ logic ການບັນທຶກລະຫັດຜ່ານຢູ່ບ່ອນນີ້
      // ຕົວຢ່າງ: ກວດສອບລະຫັດຜ່ານກົງກັນ
      if (this.password && this.password === this.passwordConfirm) {
        console.log(`Saving new password for user ID: ${this.user.id}`);
        console.log(`New password: ${this.password}`);
        // ຫຼັງຈາກບັນທຶກສຳເລັດແລ້ວ ກໍປິດ Dialog
        this.closeDialog();
      } else {
        alert("ລະຫັດຜ່ານບໍ່ກົງກັນ!");
      }
    },
    // method ເພື່ອລ້າງ form ເມື່ອປິດ dialog
    resetForm() {
      this.password = "";
      this.passwordConfirm = "";
      this.show1 = false;
      this.show2 = false;
    },
  },
  watch: {
    // ຕັ້ງຄ່າໃຫ້ form ຖືກລ້າງທຸກຄັ້ງທີ່ dialog ຖືກປິດ
    value(newValue) {
      if (!newValue) {
        this.resetForm();
      }
    },
  },
};
</script>

<style scoped>
/* style ຄືເກົ່າ */
.headline-center {
  justify-content: center;
  font-weight: bold;
  padding-top: 24px;
  padding-bottom: 16px;
}
.flex-grow-1 {
  flex-grow: 1;
}
</style>
