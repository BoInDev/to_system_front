<template>
  <v-dialog :value="value" @input="onInput" max-width="350px" persistent>
    <v-card>
      <v-card-title class="text-h6">
        ເລືອກພະນັກງານ
      </v-card-title>
      <v-card-text class="pt-4">
        <v-radio-group v-model="selectedEmployee" column>
          <v-radio
            v-for="employee in employees"
            :key="employee"
            :label="employee"
            :value="employee"
          ></v-radio>
        </v-radio-group>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn text @click="closeDialog">
          ຍົກເລີກ
        </v-btn>
        <v-btn color="primary" depressed @click="save">
          ບັນທຶກ
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  name: 'AssignmentEditDialog',
  props: {
    // สำหรับ v-model
    value: {
      type: Boolean,
      required: true,
    },
    // รายชื่อพนักงานทั้งหมด
    employees: {
      type: Array,
      required: true,
    },
    // พนักงานที่ถูกเลือกอยู่แล้ว (ถ้ามี)
    initialEmployee: {
      type: String,
      default: null,
    },
  },
  data() {
    return {
      // state ภายในสำหรับเก็บค่าที่ user เลือก
      selectedEmployee: null,
    };
  },
  watch: {
    // เมื่อ dialog เปิด, ให้ตั้งค่าเริ่มต้น
    value: {
      handler(isOpen) {
        if (isOpen) {
          this.selectedEmployee = this.initialEmployee;
        }
      },
    },
  },
  methods: {
    onInput(event) {
      this.$emit('input', event);
    },
    closeDialog() {
      this.$emit('input', false);
    },
    save() {
      // ส่ง event 'save' กลับไปพร้อมกับชื่อพนักงานที่เลือก
      this.$emit('save', this.selectedEmployee);
      this.closeDialog();
    },
  },
};
</script>
