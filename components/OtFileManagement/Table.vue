<!-- components/Table/ot-file-management.vue -->
<template>
  <div class="table-container">
    <v-simple-table class="table-responsive">
      <template v-slot:default>
        <thead>
          <tr style="background-color: #BCE2FB;">
            <th class="text-center header-text" style="min-width: 80px; position: sticky; top: 0; background-color: #BCE2FB; z-index: 1;">ລຳດັບ</th>
            <th class="text-center header-text" style="min-width: 200px; position: sticky; top: 0; background-color: #BCE2FB; z-index: 1;">ຊື່ ແລະ ນາມສະກຸນ</th>
            <th class="text-center header-text" style="min-width: 120px; position: sticky; top: 0; background-color: #BCE2FB; z-index: 1;">ຕຳແໜ່ງ</th>
            <th class="text-center header-text" style="min-width: 150px; position: sticky; top: 0; background-color: #BCE2FB; z-index: 1;">ຈຳນວນຊົ່ວໂມງໂອທີ</th>
            <th class="text-center header-text" style="min-width: 120px; position: sticky; top: 0; background-color: #BCE2FB; z-index: 1;">ຈັດການ</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(item, index) in paginatedReportData"
            :key="item.id"
            :class="index % 2 === 0 ? 'odd-row' : 'even-row'"
          >
            <td class="text-center">{{ item.no }}</td>
            <td class="text-center">{{ item.name }}</td>
            <td class="text-center">{{ item.position }}</td>
            <td class="text-center">{{ item.hours }}</td>
            <td class="text-center">
              <v-btn icon color="#2196F3" @click="emitPrintEvent(item)">
                <v-icon>mdi-printer</v-icon>
              </v-btn>
            </td>
          </tr>
        </tbody>
      </template>
    </v-simple-table>

    <div class="pagination-wrapper">
      <v-pagination
        v-model="page"
        :length="totalPages"
        :total-visible="$vuetify.breakpoint.smAndDown ? 5 : 7"
        class="custom-pagination"
      ></v-pagination>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      page: 1,
      itemsPerPage: 8,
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
          id: 4, no: 4, name: 'vilay', position: 'backend', hours: 2, department: 'ພັດທະນາລະບົບ',
          ot_records: []
        },
        {
          id: 5, no: 5, name: 'phet', position: 'frontend', hours: 3, department: 'ພັດທະນາເວັບ',
          ot_records: [
            { date: 'ຈັນ', time_range: '18:00 - 19:00', hours: 1, full_date: '01/07/2025' },
            { date: 'ອັງຄານ', time_range: '18:00 - 20:00', hours: 2, full_date: '02/07/2025' }
          ]
        },
        {
          id: 6, no: 6, name: 'phet', position: 'frontend', hours: 3, department: 'ພັດທະນາເວັບ',
          ot_records: [
            { date: 'ຈັນ', time_range: '18:00 - 19:00', hours: 1, full_date: '01/07/2025' },
            { date: 'ອັງຄານ', time_range: '18:00 - 20:00', hours: 2, full_date: '02/07/2025' }
          ]
        },
        {
          id: 7, no: 7, name: 'phet', position: 'frontend', hours: 3, department: 'ພັດທະນາເວັບ',
          ot_records: [
            { date: 'ຈັນ', time_range: '18:00 - 19:00', hours: 1, full_date: '01/07/2025' },
            { date: 'ອັງຄານ', time_range: '18:00 - 20:00', hours: 2, full_date: '02/07/2025' }
          ]
        },
        {
          id: 8, no: 8, name: 'phet', position: 'frontend', hours: 3, department: 'ພັດທະນາເວັບ',
          ot_records: [
            { date: 'ຈັນ', time_range: '18:00 - 19:00', hours: 1, full_date: '01/07/2025' },
            { date: 'ອັງຄານ', time_range: '18:00 - 20:00', hours: 2, full_date: '02/07/2025' }
          ]
        },
        {
          id: 9, no: 9, name: 'phet', position: 'frontend', hours: 3, department: 'ພັດທະນາເວັບ',
          ot_records: [
            { date: 'ຈັນ', time_range: '18:00 - 19:00', hours: 1, full_date: '01/07/2025' },
            { date: 'ອັງຄານ', time_range: '18:00 - 20:00', hours: 2, full_date: '02/07/2025' }
          ]
        },
        {
          id: 10, no: 10, name: 'phet', position: 'frontend', hours: 3, department: 'ພັດທະນາເວັບ',
          ot_records: [
            { date: 'ຈັນ', time_range: '18:00 - 19:00', hours: 1, full_date: '01/07/2025' },
            { date: 'ອັງຄານ', time_range: '18:00 - 20:00', hours: 2, full_date: '02/07/2025' }
          ]
        },

      ]
    }
  },
  computed: {
    totalPages() {
      return Math.ceil(this.reportData.length / this.itemsPerPage)
    },
    paginatedReportData() {
      const start = (this.page - 1) * this.itemsPerPage
      const end = start + this.itemsPerPage
      return this.reportData.slice(start, end)
    }
  },
  methods: {
    emitPrintEvent(item) {
      this.$emit('print-item', item)
    }
  }
}
</script>

<style scoped>
/* ກອງຕາຕະລາງຫລັກ */
.table-container {
  position: relative;
  border: 1px solid #EAEAEA;
  border-radius: 8px;
  background-color: #fff;
  width: 100%;
  box-shadow: 0 4px 8px rgba(0,0,0,0.05);
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  max-height: 70vh;
}

.v-data-table {
  overflow: visible !important;
}

@media (max-width: 600px) {
  .table-container {
    max-height: calc(100vh - 200px);
    -webkit-overflow-scrolling: touch;
  }
}

@media (max-width: 600px) {
  .table-container {
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }

  ::v-deep .v-data-table {
    min-width: 600px;
  }

  ::v-deep thead th:last-child,
  ::v-deep tbody td:last-child {
    position: sticky;
    right: 0;
    background-color: inherit;
    z-index: 1;
  }
}

/* ສີພື້ນແຖວ */
::v-deep .odd-row {
  background-color: #FFFFFF !important;
}

::v-deep .even-row {
  background-color: #F5FAFE !important;
}

::v-deep .v-simple-table tbody tr:hover {
  background-color: #E1F0FD !important;
}

/* ຫົວຂໍ້ */
.header-text {
  color: #333 !important;
  font-size: 1rem !important;
}

/* ຈັດຂໍ້ຄວາມຊິດຊ້າຍ */
::v-deep .text-left {
  text-align: left !important;
  padding-left: 16px !important;
}

/* ຕຳແໜ່ງ Pagination */
.pagination-wrapper {
  position: static;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 16px 0;
  background-color: #fff;
  border-top: 1px solid #EAEAEA;
}

/* Custom styles for pagination */
::v-deep .v-pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0;
}

::v-deep .v-pagination__item {
  margin: 0 4px;
  box-shadow: none !important;
  border: 1px solid #E0E0E0;
  background-color: #fff !important;
}

::v-deep .v-pagination__item--active {
  background-color: #0A5182 !important;
  border-color: #0A5182;
}

::v-deep .v-pagination__navigation {
  box-shadow: none !important;
  border: 1px solid #E0E0E0;
  background-color: #fff !important;
  margin: 0 4px;
}

@media (max-width: 600px) {
  ::v-deep .v-pagination__item,
  ::v-deep .v-pagination__navigation {
    margin: 0 2px;
  }

  .pagination-wrapper {
    padding: 12px 0;
  }
}
</style>
