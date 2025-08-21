<!-- components/Table/index.vue -->
<template>
  <div class="table-container">
    <v-simple-table class="table-responsive">
      <template v-slot:default>
        <thead>
          <tr style="background-color: #BCE2FB;">
             <!-- Headers remain the same -->
            <th class="text-center header-text" style="position: sticky; top: 0; background-color: #BCE2FB; z-index: 1;">ລຳດັບ</th>
            <th class="text-center header-text" style="position: sticky; top: 0; background-color: #BCE2FB; z-index: 1;">ຊື່ ແລະ ນາມສະກຸນ</th>
            <th class="text-center header-text" style="position: sticky; top: 0; background-color: #BCE2FB; z-index: 1;">ຕຳແໜ່ງ</th>
            <th class="text-center header-text" style="position: sticky; top: 0; background-color: #BCE2FB; z-index: 1;">ຊ່ວງໄລຍະເວລາແຕ່ຈັກໂມງ ຫາ ຈັກໂມງ</th>
            <th class="text-center header-text" style="position: sticky; top: 0; background-color: #BCE2FB; z-index: 1;">ລວມຈຳນວນມື້</th>
            <th class="text-center header-text" style="position: sticky; top: 0; background-color: #BCE2FB; z-index: 1;">ຈຳນວນຊົ່ວໂມງ</th>
            <th class="text-center header-text" style="position: sticky; top: 0; background-color: #BCE2FB; z-index: 1;">ລວມຈຳນວນຊົ່ວໂມງ</th>
          </tr>
        </thead>
        <tbody>
          <!-- ປ່ຽນ v-for ໃຫ້ໃຊ້ paginatedItems -->
          <tr
            v-for="(item, index) in paginatedItems"
            :key="item.id"
            :class="index % 2 === 0 ? 'odd-row' : 'even-row'"
          >
            <td class="text-center">{{ item.id }}</td>
            <td class="text-center">{{ item.name }}</td>
            <td class="text-center">{{ item.position }}</td>
            <td class="text-center">{{ item.timeRange }}</td>
            <td class="text-center">{{ item.totalDays }}</td>
            <td class="text-center">{{ item.hoursPerDay }}</td>
            <td class="text-center">{{ item.totalHours }}</td>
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
  // 1. ເພີ່ມ props ເພື່ອຮັບຂໍ້ມູນ
  props: {
    items: {
      type: Array,
      default: () => [] // ຄ່າ default ເປັນ array ວ່າງ
    }
  },
  data() {
    return {
      page: 1,
      itemsPerPage: 8,
      // 2. ລົບ hardcoded `desserts` data ອອກ
    }
  },
  computed: {
    // 3. ປ່ຽນ computed properties ໃຫ້ໃຊ້ `this.items` (prop) ແທນ `this.desserts`
    totalPages() {
      return Math.ceil(this.items.length / this.itemsPerPage)
    },
    paginatedItems() { // ປ່ຽນຊື່ຈາກ paginatedDesserts
      const start = (this.page - 1) * this.itemsPerPage
      const end = start + this.itemsPerPage
      return this.items.slice(start, end)
    }
  },
  watch: {
    // ເມື່ອຂໍ້ມູນ items ປ່ຽນ (ເຊັ່ນ ຖືກກັ່ນຕອງ), ໃຫ້ກັບໄປໜ້າທີ 1
    items() {
      this.page = 1;
    }
  }
}
</script>

<style scoped>
/* Styles remain the same */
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
::v-deep .odd-row {
  background-color: #FFFFFF !important;
}
::v-deep .even-row {
  background-color: #F5FAFE !important;
}
::v-deep .v-simple-table tbody tr:hover {
  background-color: #E1F0FD !important;
}
.header-text {
  color: #333 !important;
  font-size: 1rem !important;
}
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
::v-deep .v-pagination__item--active {
  background-color: #0A5182 !important;
  border-color: #0A5182;
}
</style>
