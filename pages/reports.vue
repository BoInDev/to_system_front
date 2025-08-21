<template>
  <v-container fluid class="mt-12">
    <!-- 1. ส่วนของหน้าเว็บปกติ จะไม่ถูกพิมพ์ -->
    <ReportsHeader
      @date-range-changed="handleDateChange"
      @print-clicked="openPrintDialog"
      class="mb-2"
    ></ReportsHeader>
    <Table :items="filteredData"></Table>

    <!-- 2. เรียกใช้ Dialog ที่สร้างขึ้นใหม่ -->
    <!-- ส่ง v-model, items, และ startDate/endDate ไปให้ -->
    <ReportPrintDialog
      v-model="showPrintDialog"
      :items="filteredData"
      :start-date="startDate"
    />
  </v-container>
</template>

<script>
import ReportsHeader from '@/components/Reports/ReportsHeader.vue'
import Table from '@/components/Reports/Table.vue'
// 3. Import component Dialog ใหม่
import ReportPrintDialog from '@/components/Reports/Printer.vue'

export default {
  components: {
    ReportsHeader,
    Table,
    ReportPrintDialog, // 4. ลงทะเบียน component
  },
  data() {
    return {
      // 5. เพิ่ม state สำหรับควบคุมการเปิด/ปิด dialog
      showPrintDialog: false,
      startDate: '2025-07-25',
      endDate: '2025-08-13',
      allData: [
        // ... ข้อมูลของคุณเหมือนเดิม ...
         { id: 1, date: '2025-07-25', name: 'phet', position: 'frontend', timeRange: '18:00 - 21:00', totalDays: '7 ມື້', hoursPerDay: '3 ຊົ່ວໂມງ', totalHours: '21 ຊົ່ວໂມງ' },
        { id: 2, date: '2025-07-26', name: 'tukky', position: 'backend', timeRange: '18:00 - 21:00', totalDays: '7 ມື້', hoursPerDay: '3 ຊົ່ວໂມງ', totalHours: '21 ຊົ່ວໂມງ' },
        { id: 3, date: '2025-08-01', name: 'phet', position: 'frontend', timeRange: '18:00 - 21:00', totalDays: '7 ມື້', hoursPerDay: '3 ຊົ່ວໂມງ', totalHours: '21 ຊົ່ວໂມງ' },
        { id: 4, date: '2025-08-10', name: 'tukky', position: 'backend', timeRange: '18:00 - 21:00', totalDays: '7 ມື້', hoursPerDay: '3 ຊົ່ວໂມງ', totalHours: '21 ຊົ່ວໂມງ' },
      ],
    }
  },
  computed: {
    // ... computed property ของคุณเหมือนเดิม ...
    filteredData() {
      if (!this.startDate || !this.endDate) {
        return this.allData;
      }
      const start = new Date(this.startDate);
      const end = new Date(this.endDate);
      start.setHours(0, 0, 0, 0);
      end.setHours(23, 59, 59, 999);
      return this.allData.filter(item => {
        const itemDate = new Date(item.date);
        return itemDate >= start && itemDate <= end;
      });
    }
  },
  methods: {
    handleDateChange(dateRange) {
      this.startDate = dateRange.start
      this.endDate = dateRange.end
    },
    // 6. เปลี่ยน method handlePrint เป็นการเปิด Dialog
    openPrintDialog() {
      this.showPrintDialog = true
    },
  },
}
</script>

<style scoped>
/* ไม่จำเป็นต้องมี style @media print ที่นี่แล้ว เพราะถูกจัดการใน Dialog component */
</style>
