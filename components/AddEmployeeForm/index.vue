<template>
  <v-dialog v-model="dialog" persistent max-width="416px" max-height="353px">

    <v-card class="rounded-xl">
      <v-card-title class="text-h6 font-weight-bold justify-center pt-6">
        ເພີ່ມພະນັກງານ
      </v-card-title>

      <v-card-text class="pt-4">
        <v-container>
          <!-- v-form ຊ່ວຍໃນການຈັດການຟິວ ແລະ ການກວດສອບຄ່າ -->
          <v-form ref="form">
            <v-text-field
              v-model="employee.firstName"
              label="ຊື່"
              prepend-inner-icon="mdi-account"
              variant="outlined"
              class="mb-3"
            ></v-text-field>

            <v-text-field
              v-model="employee.lastName"
              label="ນາມສະກຸນ"
              prepend-inner-icon="mdi-account"
              variant="outlined"
              class="mb-3"
            ></v-text-field>

            <v-text-field
              v-model="employee.position"
              label="ຕຳແໜ່ງ"
              variant="outlined"
            ></v-text-field>
          </v-form>
        </v-container>
      </v-card-text>

      <v-card-actions class="justify-end pb-6">
        <v-btn
          @click="closeDialog"
          size="large"
          variant="outlined"
          color="#ECEFF1"
          width="116px"
          height="56px"
          class="px-8 rounded-lg"
        >
          <span class="font-weight-bold" style="color: #686868">
            ຍົກເລີກ
          </span>
        </v-btn>

        <!-- ປຸ່ມບັນທຶກ -->
        <v-btn
          @click="saveEmployee"
          color="#0A5182"
          size="large"
          variant="flat"
          width="116px"
          height="56px"
          class="px-8 ml-4 white--text rounded-lg"
        >
          <span class="font-weight-bold">
            ບັນທຶກ
          </span>
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  name: "AddEmployeeForm",
  props: {
    value: {
      type: Boolean,
      required: true,
    },
  },
  data() {
    return {
      // ຂໍ້ມູນແບບ model ສຳລັບເກັບຄ່າຈາກຟອມ
      employee: {
        firstName: "",
        lastName: "",
        position: "",
      },
    };
  },
  computed: {
    dialog: {
      get() {
        return this.value;
      },
      set(val) {
        this.$emit("input", val);
      },
    },
  },
  methods: {
    // ປິດ Dialog ແລະ ລ້າງຄ່າຟອມ
    closeDialog() {
      this.dialog = false;
      this.$nextTick(() => {
        this.$refs.form.reset();
      });
    },

    // ບັນທຶກຂໍ້ມູນພະນັກງານ
    saveEmployee() {
      this.$emit("save", { ...this.employee });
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
</style>
