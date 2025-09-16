<!-- pages/ot-file-management.vue -->
<template>
  <v-app style="background-color: #f7f8fc;">
    <v-container fluid class="mt-16">
      <div class="page-content-container">
        <PageHeader :months="laoMonths" v-model="selectedMonth" @print-preview-clicked="handlePrintAll" item-text="text"
          item-value="value" />

        <!-- Table component with API connection -->
        <Table ref="tableComponent" class="mt-5" :year="currentYear" :month="selectedMonth"
          @print-item="handlePrintSingle" @print-all="handlePrintAllData" />
      </div>

      <Printer v-model="isPrintDialogVisible" :items-to-print="itemsToPrint" :year="currentYear" :month="selectedMonth" />
    </v-container>
  </v-app>
</template>

<script>
import PageHeader from '~/components/OtFileManagement/CalendarHeader.vue'
import Printer from '~/components/OtFileManagement/Printer.vue'
import Table from '~/components/OtFileManagement/Table.vue'

export default {
  name: 'OtFileManagement',
  components: {
    PageHeader,
    Printer,
    Table,
  },
  data() {
    return {
      isPrintDialogVisible: false,

      // ປີປັດຈຸບັນ
      currentYear: new Date().getFullYear(),

      // ເດືອນທີ່ເລືອກ (ຄ່າເລີ່ມຕົ້ນຄືເດືອນປະຈຸບັນ)
      selectedMonth: new Date().getMonth() + 1,

      // ລາຍການເດືອນສຳລັບ dropdown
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

      // ຂໍ້ມູນທີ່ຈະສົ່ງໄປພິມ
      itemsToPrint: [],
    }
  },
  methods: {
    handlePrintSingle(item) {
      console.log('Printing single item:', item);
      this.itemsToPrint = [item];
      this.isPrintDialogVisible = true;
    },

    handlePrintAll() {
      // ຂໍຂໍ້ມູນທັງໝົດຈາກ Table component
      this.$refs.tableComponent?.getAllDataForPrint()
    },

    handlePrintAllData(allData) {
      console.log(`Printing all ${allData.length} items for month ${this.selectedMonth}:`, allData);
      this.itemsToPrint = allData;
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
  padding: 1rem;
}
</style>