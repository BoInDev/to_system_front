<!-- pages/ot-file-management.vue -->
<template>
  <v-app style="background-color: #f7f8fc;">
    <v-container fluid class="mt-16">
      <div class="page-content-container">
        <!-- 1. แก้ไข: ให้ปุ่ม Print Preview เรียก method 'handlePrintAll' -->
        <PageHeader
          :months="laoMonths"
          v-model="selectedMonth"
          @print-preview-clicked="handlePrintAll"
        />

        <!-- 2. แก้ไข: ดักฟัง event และเรียก method 'handlePrintSingle' ที่ชัดเจน -->
        <!--    และส่งข้อมูล reportData ทั้งหมดลงไปให้ Table ผ่าน prop -->
        <Table
          class="mt-5"
          :report-data="reportData"
          @print-item="handlePrintSingle"
        />
      </div>

      <!-- 3. แก้ไข: เปลี่ยนชื่อ prop เป็น ':items-to-print' และส่งข้อมูล 'itemsToPrint' -->
      <Printer
        v-model="isPrintDialogVisible"
        :items-to-print="itemsToPrint"
      />
    </v-container>
  </v-app>
</template>

<script>
// หมายเหตุ: ตรวจสอบ Path ของ Component ให้ถูกต้องตามโปรเจกต์ของคุณ
import PageHeader from '~/components/OtFileManagement/CalendarHeader.vue'
import Printer from '~/components/OtFileManagement/Printer.vue' // หรือ PrintDialog.vue ตามชื่อไฟล์ของคุณ
import Table from '~/components/OtFileManagement/Table.vue'

export default {
  components: {
    PageHeader,
    Printer,
    Table,
  },
  data() {
    return {
      isPrintDialogVisible: false,
      selectedMonth: 'ສິງຫາ',
      laoMonths: [
        'ມັງກອນ', 'ກຸມພາ', 'ມີນາ', 'ເມສາ', 'ພຶດສະພາ', 'ມິຖຸນາ',
        'ກໍລະກົດ', 'ສິງຫາ', 'ກັນຍາ', 'ຕຸລາ', 'ພະຈິກ', 'ທັນວາ'
      ],

      // 4. ย้ายข้อมูลทั้งหมดมาเป็นศูนย์กลางที่หน้านี้
      reportData: [
        {
          id: 1, no: 1, name: 'phet', position: 'frontend', hours: 3, department: 'ພັດທະນາເວັບ',
          ot_records: [
            { date: 'ຈັນ', time_range: '18:00 - 19:00', hours: 1, full_date: '01/07/2025' },
            { date: 'ອັງຄານ', time_range: '18:00 - 20:00', hours: 2, full_date: '02/07/2025' }
          ]
        },
        {
          id: 2, no: 2, name: 'tukky', position: 'backend', hours: 3, department: 'ພັດທະນາລະບົບ',
          ot_records: [
            { date: 'ພຸດ', time_range: '18:30 - 21:30', hours: 3, full_date: '03/07/2025' }
          ]
        },
        {
          id: 3, no: 3, name: 'somboun', position: 'frontend', hours: 5, department: 'ພັດທະນາເວັບ',
          ot_records: [
            { date: 'ສຸກ', time_range: '18:00 - 21:00', hours: 3, full_date: '05/07/2025' },
            { date: 'ເສົາ', time_range: '09:00 - 11:00', hours: 2, full_date: '06/07/2025' }
          ]
        },
         {
          id: 1, no: 1, name: 'phet', position: 'frontend', hours: 3, department: 'ພັດທະນາເວັບ',
          ot_records: [
            { date: 'ຈັນ', time_range: '18:00 - 19:00', hours: 1, full_date: '01/07/2025' },
            { date: 'ອັງຄານ', time_range: '18:00 - 20:00', hours: 2, full_date: '02/07/2025' }
          ]
        }, {
          id: 1, no: 1, name: 'phet', position: 'frontend', hours: 3, department: 'ພັດທະນາເວັບ',
          ot_records: [
            { date: 'ຈັນ', time_range: '18:00 - 19:00', hours: 1, full_date: '01/07/2025' },
            { date: 'ອັງຄານ', time_range: '18:00 - 20:00', hours: 2, full_date: '02/07/2025' }
          ]
        },
      ],

      // 5. ใช้ data ตัวนี้ตัวเดียวในการส่งข้อมูลไปพิมพ์ (เป็น Array เสมอ)
      itemsToPrint: [],
    }
  },
  methods: {
    // 6. จัดระเบียบ Method ให้เหลือแค่ 2 ตัวหลัก
    // Method สำหรับพิมพ์คนเดียว (ถูกเรียกจาก Table)
    handlePrintSingle(item) {
      console.log('Printing single item:', item);
      // นำข้อมูลคนที่ถูกเลือก ใส่ใน Array แล้วส่งไป
      this.itemsToPrint = [item];
      this.isPrintDialogVisible = true;
    },

    // Method สำหรับพิมพ์ทั้งหมด (ถูกเรียกจาก PageHeader)
    handlePrintAll() {
      console.log('Printing all items:', this.reportData);
      // นำข้อมูลทั้งหมดใน reportData ส่งไป
      this.itemsToPrint = this.reportData;
      this.isPrintDialogVisible = true;
    }
  },
}
</script>

<style scoped>
.page-main-title {
  font-size: 2rem;
  font-weight: 500;
  color: #333;
}
</style>
