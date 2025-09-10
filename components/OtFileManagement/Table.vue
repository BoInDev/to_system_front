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
          <!-- ສະແດງແຖວຂໍ້ມູນ ຖ້າຫາກມີຂໍ້ມູນ -->
          <template v-if="paginatedReportData.length > 0">
            <tr
              v-for="(item, index) in paginatedReportData"
              :key="item.id"
              :class="index % 2 === 0 ? 'odd-row' : 'even-row'"
            >
              <td class="text-center">{{ item.no }}</td>
              <td class="text-left">{{ item.name }}</td>
              <td class="text-center">{{ item.position }}</td>
              <td class="text-center">{{ item.hours }} ຊົ່ວໂມງ</td>
              <td class="text-center">
                <v-btn icon color="#2196F3" @click="emitPrintEvent(item)">
                  <v-icon>mdi-printer</v-icon>
                </v-btn>
              </td>
            </tr>
          </template>
          <!-- ສະແດງຂໍ້ຄວາມ "ບໍ່ມີຂໍ້ມູນ" ຖ້າ array ວ່າງ -->
          <template v-else>
            <tr>
              <td colspan="5" class="text-center py-8 grey--text">
                <v-icon large color="grey lighten-1">mdi-inbox-arrow-down-outline</v-icon>
                <div class="mt-2">ບໍ່ມີຂໍ້ມູນລາຍງານສຳລັບເດືອນນີ້</div>
              </td>
            </tr>
          </template>
        </tbody>
      </template>
    </v-simple-table>

    <!-- ສະແດງ Pagination ສະເພາະເມື່ອມີຂໍ້ມູນຫຼາຍກວ່າ 1 ໜ້າ -->
    <div v-if="totalPages > 1" class="pagination-wrapper">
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
  // 1. ເພີ່ມ props ເພື່ອຮັບຂໍ້ມູນຈາກ Parent Component
  props: {
    reportData: {
      type: Array,
      required: true,
      default: () => [] // ໃຫ້ default ເປັນ array ວ່າງ
    }
  },
  data() {
    return {
      page: 1,
      itemsPerPage: 8,
      // 2. ລົບ reportData ທີ່ເປັນ hardcode ອອກຈາກ data()
    }
  },
  computed: {
    totalPages() {
      // 3. ປ່ຽນມາໃຊ້ this.reportData ຈາກ props
      return Math.ceil(this.reportData.length / this.itemsPerPage)
    },
    paginatedReportData() {
      const start = (this.page - 1) * this.itemsPerPage
      const end = start + this.itemsPerPage
      // 4. ໃຊ້ this.reportData ຈາກ props ໃນການ slice
      const slicedData = this.reportData.slice(start, end)

      // 5. ສ້າງລຳດັບ (no) ແບບ dynamic ໂດຍອີງຕາມໜ້າປັດຈຸບັນ
      return slicedData.map((item, index) => ({
        ...item,
        no: start + index + 1
      }))
    }
  },
  // 6. ເພີ່ມ watch ເພື່ອ reset page ກັບไปໜ້າ 1 ທຸກຄັ້ງທີ່ຂໍ້ມູນຫຼັກປ່ຽນ
  watch: {
    reportData() {
      this.page = 1;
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
  max-height: 70vh; /* ປັບຄວາມສູງຕາມຄວາມເໝາະສົມ */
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
  font-weight: 600;
}

/* ຈັດຂໍ້ຄວາມຊິດຊ້າຍ */
::v-deep .text-left {
  text-align: left !important;
  padding-left: 16px !important;
}

/* ຕຳແໜ່ງ Pagination */
.pagination-wrapper {
  position: sticky; /* Make it sticky */
  bottom: 0; /* Stick to the bottom of the container */
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 16px 0;
  background-color: #fff;
  border-top: 1px solid #EAEAEA;
  z-index: 2; /* Ensure it's above table rows */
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
  color: #fff !important;
}

::v-deep .v-pagination__navigation {
  box-shadow: none !important;
  border: 1px solid #E0E0E0;
  background-color: #fff !important;
  margin: 0 4px;
}
</style>
