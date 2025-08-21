<!-- components/AddReportDialog/index.vue -->
<template>
  <v-dialog :value="value" @input="onInput" max-width="600px" persistent scrollable>
    <v-card>
      <v-card-title class="text-h6 font-weight-regular">
        ເພີ່ມບັນທຶກ App InseeHub
      </v-card-title>

      <v-divider></v-divider>

      <v-card-text class="pt-4">
        <v-radio-group v-model="localLogData.logType" row hide-details class="mb-4">
          <v-radio label="ສະຫຼະ 6 ໂຕ" value="type_a"></v-radio>
          <v-radio label="ຫວຍລາສີ" value="type_b"></v-radio>
        </v-radio-group>

        <!-- Loop สร้าง Textarea สำหรับแต่ละ Service -->
        <div v-for="service in services" :key="service.key" class="mb-2">
          <v-textarea
            v-model="localLogData.notes[service.key]"
            :label="service.name"
            placeholder="ຂຽນລາຍລະອຽດວຽກ"
            rows="2"
            outlined
            dense
            hide-details
            no-resize
          ></v-textarea>
        </div>
      </v-card-text>

      <v-divider></v-divider>

      <v-card-actions class="pa-4">
        <v-spacer></v-spacer>
        <v-btn text @click="closeDialog" width="100">
          ຍົກເລີກ
        </v-btn>
        <v-btn color="primary" depressed @click="saveLog" width="100">
          ບັນທຶກ
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
// โครงสร้างข้อมูลเริ่มต้นสำหรับฟอร์ม
const createDefaultLogData = () => ({
  logType: 'type_a', // ค่าเริ่มต้นของ radio button
  notes: {
    BCEL: '', LDB: '', APB: '', JDB: '', STB: '',
    LVB: '', IB: '', 'M-money': '', 'U-money': '',
  },
});

export default {
  name: 'AddReportDialog',
  props: {
    value: {
      type: Boolean,
      required: true,
    },
    day: {
      type: Object,
      default: null,
    },
    // รับข้อมูลทั้งฟอร์มเป็น Object
    initialLogData: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {
      // state ภายในสำหรับเก็บข้อมูลในฟอร์ม
      localLogData: createDefaultLogData(),

      // รายชื่อ service ทั้งหมดสำหรับ v-for
      services: [
        { key: 'BCEL', name: 'BCEL' },
        { key: 'LDB', name: 'LDB' },
        { key: 'APB', name: 'APB' },
        { key: 'JDB', name: 'JDB' },
        { key: 'STB', name: 'STB' },
        { key: 'LVB', name: 'LVB' },
        { key: 'IB', name: 'IB' },
        { key: 'M-money', name: 'M-money' },
        { key: 'U-money', name: 'U-money' },
      ],
    };
  },
  watch: {
    // เมื่อ dialog ถูกเปิด ให้ set ค่าเริ่มต้นของฟอร์ม
    value: {
      handler(isOpen) {
        if (isOpen) {
          // ใช้ deep copy เพื่อไม่ให้แก้ไข prop โดยตรง
          const initialData = this.initialLogData && this.initialLogData.notes
            ? JSON.parse(JSON.stringify(this.initialLogData))
            : createDefaultLogData();
          this.localLogData = initialData;
        }
      },
      immediate: true,
    },
  },
  methods: {
    onInput(event) {
      this.$emit('input', event);
    },
    closeDialog() {
      this.$emit('input', false);
    },
    saveLog() {
      this.$emit('save', {
        day: this.day,
        logData: this.localLogData, // ส่งกลับเป็น object
      });
      this.closeDialog();
    },
  },
};
</script>
