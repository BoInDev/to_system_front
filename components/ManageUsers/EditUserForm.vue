<template>
  <!-- ... ສ່ວນ template ຂອງທ່ານບໍ່ມີການປ່ຽນແປງ ... -->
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
            <v-row dense class="pa-2">
              <!-- First Name -->
              <v-col cols="6">
                <label class="d-block mb-1 text-grey-darken-1 font-weight-regular text-subtitle-2">ຊື່ຜູ້ໃຊ້</label>
                <v-text-field
                  v-model="user.firstName"
                  placeholder="ປ້ອນຊື່"
                  density="compact"
                  variant="outlined"
                  hide-details="auto"
                />
              </v-col>
              <!-- Last Name -->
              <v-col cols="6">
                <label class="d-block mb-1 text-grey-darken-1 font-weight-regular text-subtitle-2">ນາມສະກຸນ</label>
                <v-text-field
                  v-model="user.lastName"
                  placeholder="ປ້ອນນາມສະກຸນ"
                  density="compact"
                  variant="outlined"
                  hide-details="auto"
                />
              </v-col>

              <!-- Role -->
              <v-col cols="12">
                 <label class="d-block mb-1 text-grey-darken-1 font-weight-regular text-subtitle-2">ສິດຜູ້ໃຊ້</label>
                <v-select
                  v-model="user.roleId"
                  :items="allRoles"
                  item-text="role_name"
                  item-value="role_id"
                  placeholder="ເລືອກສິດຜູ້ໃຊ້"
                  density="compact"
                  variant="outlined"
                  hide-details="auto"
                />
              </v-col>

            </v-row>
          </v-form>
        </v-card-text>

        <!-- Buttons -->
        <v-card-actions class="justify-end pa-4">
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
    <success-dialog v-model="showSuccessDialog" :message="successMessage" />
  </div>
</template>

<script>
import SuccessDialog from "~/components/Shared/SuccessDialog.vue";

export default {
  name: "EditUserForm",
  components: { SuccessDialog },
  props: {
    value: { type: Boolean, required: true },
    editedUser: { type: Object, default: () => ({}) },
  },
  data() {
    return {
      dialog: this.value,
      user: this.getEmptyUser(),
      saveError: null,
      showSuccessDialog: false,
      successMessage: "",
    };
  },
  created() {
    this.$store.dispatch("roles/fetchAll");
  },
  computed: {
    allRoles() {
      return (this.$store.getters["roles/all"] || []).map(role => ({
          role_id: role.role_id,
          role_name: role.role_name
      }));
    },
    updateUserStatus() {
      // CORRECTED: Pointing to the new 'employeeList' store module
      return this.$store.getters["employeeList/updateUserStatus"];
    },
  },
  watch: {
    value(val) {
      this.dialog = val;
    },
    dialog(val) {
      if (val) {
        this.$nextTick(() => {
          this.populateForm();
        });
      } else {
        this.resetForm();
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
          roleId: newUser.role_id ? Number(newUser.role_id) : null,
          employee_status_id: newUser.employee_status_id ? Number(newUser.employee_status_id) : 1,
        };
      } else {
        this.user = this.getEmptyUser();
      }
    },
    closeDialog() {
      this.dialog = false;
    },
    async saveUser() {
      this.saveError = null;
      // CORRECTED: Dispatching the new action in the 'employeeList' store module
      const result = await this.$store.dispatch(
        "employeeList/updateUser",
        this.user
      );

      if (result.success) {
        this.closeDialog();
        this.successMessage = result.message || "ບັນທຶກສຳເລັດ";
        this.showSuccessDialog = true;
        this.$emit("user-updated");
      } else {
        this.saveError = result.message;
      }
    },
    resetForm() {
      this.saveError = null;
      // CORRECTED: Dispatching the reset action in the 'employeeList' store module
      this.$store.dispatch("employeeList/resetUpdateUserStatus");
      if (this.$refs.form) this.$refs.form.resetValidation();
      this.user = this.getEmptyUser();
    },
    getEmptyUser() {
      return {
        firstName: "",
        lastName: "",
        roleId: null,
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
</style>
