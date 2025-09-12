<template>
  <v-dialog v-model="dialog" persistent max-width="416px" max-height="353px">
    <v-card class="rounded-xl">
      <v-card-title class="text-h6 font-weight-bold justify-center pt-6">
        เพิ่มพนักงาน
      </v-card-title>

      <v-card-text class="pt-4">
        <v-container>
          <v-form ref="form">
            <v-text-field
              v-model="employee.firstName"
              label="ชื่อ"
              prepend-inner-icon="mdi-account"
              variant="outlined"
              class="mb-3"
            ></v-text-field>

            <v-text-field
              v-model="employee.lastName"
              label="นามสกุล"
              prepend-inner-icon="mdi-account"
              variant="outlined"
              class="mb-3"
            ></v-text-field>

            <!-- v-autocomplete ที่ผูกกับ Vuex store ตามสไตล์ใหม่ -->
            <v-autocomplete
              v-model="employee.position"
              :items="roles"
              item-text="role_name"
              item-value="id"
              label="ตำแหน่ง"
              variant="outlined"
              prepend-inner-icon="mdi-briefcase-outline"
              :loading="rolesStatus === 'loading'"
              :disabled="rolesStatus === 'loading' || rolesStatus === 'error'"
              :error-messages="rolesError"
            ></v-autocomplete>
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
            ยกเลิก
          </span>
        </v-btn>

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
            บันทึก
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
      // ข้อมูลแบบ model สำหรับเก็บค่าจากฟอร์ม
      employee: {
        firstName: "",
        lastName: "",
        position: null, // ค่าเริ่มต้นสำหรับ v-autocomplete
      },
    };
  },
  // ใช้ async fetch() เพื่อดึงข้อมูลตอน component ถูกโหลด (ตามสไตล์ Nuxt.js)
  async fetch() {
    // ตรวจสอบก่อนว่ายังไม่มีข้อมูล หรือสถานะไม่ใช่ 'success' เพื่อไม่ให้ fetch ซ้ำซ้อน
    if (this.$store.getters['roles/status'] !== 'success') {
      await this.$store.dispatch('roles/fetchAll');
    }
  },
  computed: {
    // computed properties ที่เรียกใช้ getters โดยตรง (ตามสไตล์ตัวอย่าง)
    roles() {
      return this.$store.getters['roles/all'];
    },
    rolesStatus() {
      return this.$store.getters['roles/status'];
    },
    rolesError() {
      return this.$store.getters['roles/error'];
    },

    // จัดการ v-model ของ dialog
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
    // ปิด Dialog และล้างค่าฟอร์ม
    closeDialog() {
      this.dialog = false;
      this.$nextTick(() => {
        this.$refs.form.reset();
        // ต้อง reset model โดยตรงด้วย
        this.employee = {
          firstName: "",
          lastName: "",
          position: null,
        };
      });
    },

    // บันทึกข้อมูลพนักงาน
    saveEmployee() {
      // เมื่อบันทึก `employee.position` จะเป็น id ของตำแหน่งที่เลือก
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
