<!-- pages/ot-file-management.vue -->
<template>
  <v-app style="background-color: #f7f8fc;">
    <v-container fluid class="mt-16">
      <div class="page-content-container">
        <PageHeader
          :months="laoMonths"
          v-model="selectedMonth"
          @print-preview-clicked="handlePrintAll"
          item-text="text"
          item-value="value"
        />

        <!-- 3. ປ່ຽນໄປໃຊ້ 'filteredReportData' ທີ່ເປັນ computed property -->
        <!-- ຕອນນີ້ Table ຈະອັບເດດອັດຕະໂນມັດເມື່ອເດືອນປ່ຽນ -->
        <Table
          class="mt-5"
          :report-data="filteredReportData"
          @print-item="handlePrintSingle"
        />
      </div>

      <Printer
        v-model="isPrintDialogVisible"
        :items-to-print="itemsToPrint"
      />
    </v-container>
  </v-app>
</template>

<script>
import PageHeader from '~/components/OtFileManagement/CalendarHeader.vue'
import Printer from '~/components/OtFileManagement/Printer.vue'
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

      // 1. ປ່ຽນ selectedMonth ໃຫ້ເກັບເປັນໂຕເລກ (value) ເພື່ອໃຫ້ຈັດການງ່າຍ
      // ຄ່າເລີ່ມຕົ້ນຄືເດືອນ 8 (ສິງຫາ)
      selectedMonth: 8,

      // ປ່ຽນ laoMonths ໃຫ້ເປັນ Array of Objects ເພື່ອໃຫ້ v-select ເຮັດວຽກໄດ້ດີ
      laoMonths: [
        { text: 'ມັງກອນ', value: 1 },
        { text: 'ກຸມພາ', value: 2 },
        { text: 'ມີນາ', value: 3 },
        { text: 'ເມສາ', value: 4 },
        { text: 'ພຶດສະພາ', value: 5 },
        { text: 'ມິຖຸນາ', value: 6 },
        { text: 'ກໍລະກົດ', value: 7 },
        { text: 'ສິງຫາ', value: 8 },
        { text: 'ກັນຍາ', value: 9 },
        { text: 'ຕຸລາ', value: 10 },
        { text: 'ພະຈິກ', value: 11 },
        { text: 'ທັນວາ', value: 12 },
      ],

      // 2. ປັບໂຄງສ້າງຂໍ້ມູນໃໝ່: ໃຊ້ Object ໂດຍມີ Key ເປັນເລກເດືອນ
      allReportsByMonth: {
        // ຂໍ້ມູນເດືອນ 7 (ກໍລະກົດ)
        7: [
          {
            id: 1, name: 'ທ້າວ ເພັດສະໝອນ', position: 'frontend', hours: 3, department: 'ພັດທະນາເວັບ',
            ot_records: [
              { date: 'ຈັນ', time_range: '18:00 - 19:00', hours: 1, full_date: '01/07/2025' },
              { date: 'ອັງຄານ', time_range: '18:00 - 20:00', hours: 2, full_date: '02/07/2025' }
            ]
          },
          {
            id: 2, name: 'ນາງ ຕຸກກี้', position: 'backend', hours: 3, department: 'ພັດທະນາລະບົບ',
            ot_records: [
              { date: 'ພຸດ', time_range: '18:30 - 21:30', hours: 3, full_date: '03/07/2025' }
            ]
          },
        ],
        // ຂໍ້ມູນເດືອນ 8 (ສິງຫາ)
        8: [
          {
            id: 3, name: 'ທ້າວ ສົມບູນ', position: 'frontend', hours: 5, department: 'ພັດທະນາເວັບ',
            ot_records: [
              { date: 'ສຸກ', time_range: '18:00 - 21:00', hours: 3, full_date: '05/08/2025' },
              { date: 'ເສົາ', time_range: '09:00 - 11:00', hours: 2, full_date: '06/08/2025' }
            ]
          },
           {
            id: 4, name: 'ທ້າວ ບຸນມີ', position: 'designer', hours: 8, department: 'ອອກແບບ',
            ot_records: [
              { date: 'ຈັນ', time_range: '18:00 - 22:00', hours: 4, full_date: '11/08/2025' },
              { date: 'ອັງຄານ', time_range: '18:00 - 22:00', hours: 4, full_date: '12/08/2025' }
            ]
          },
        ],
        // ເດືອນ 9 (ກັນຍາ) ມີແຕ່ຄົນດຽວ
         9: [
          {
            id: 5, name: 'ນາງ ມາລາ', position: 'tester', hours: 10, department: 'QA',
            ot_records: []
          },
        ]
        // ເດືອນອື່ນໆທີ່ບໍ່ມີຂໍ້ມູນ ຈະສະແດງເປັນຕາຕະລາງວ່າງ
      },

      // ຂໍ້ມູນທີ່ຈະສົ່ງໄປພິມ (ບໍ່ປ່ຽນແປງ)
      itemsToPrint: [],
    }
  },
  computed: {
    // 4. ສ້າງ Computed Property ເພື່ອກອງຂໍ້ມູນສະແດງໃນຕາຕະລາງ
    filteredReportData() {
      // ດຶງຂໍ້ມູນຈາກ allReportsByMonth ໂດຍໃຊ້ selectedMonth ເປັນ key
      // ຖ້າເດືອນທີ່ເລືອກບໍ່ມີຂໍ້ມູນ, ໃຫ້ return ເປັນ array ວ່າງ [] ເພື່ອປ້ອງກັນ error
      return this.allReportsByMonth[this.selectedMonth] || [];
    }
  },
  methods: {
    handlePrintSingle(item) {
      console.log('Printing single item:', item);
      this.itemsToPrint = [item];
      this.isPrintDialogVisible = true;
    },

    // 5. ອັບເດດ handlePrintAll ໃຫ້ພິມສະເພາະຂໍ້ມູນທີ່ກອງແລ້ວ
    handlePrintAll() {
      // ໃຊ້ຂໍ້ມູນຈາກ computed property ທີ່ຖືກກອງແລ້ວ
      console.log(`Printing all ${this.filteredReportData.length} items for month ${this.selectedMonth}:`, this.filteredReportData);
      this.itemsToPrint = this.filteredReportData;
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
.page-content-container {
  /* You can add specific styling for the main content area here */
  padding: 1rem;
}
</style>
