<!-- components/OtFileManagement/Table.vue -->
<template>
  <div class="table-container">
    <v-simple-table class="table-responsive">
      <template v-slot:default>
        <thead>
          <tr style="background-color: #BCE2FB;">
            <th class="text-center header-text"
              style="min-width: 80px; position: sticky; top: 0; background-color: #BCE2FB; z-index: 1;">ລຳດັບ</th>
            <th class="text-center header-text"
              style="min-width: 200px; position: sticky; top: 0; background-color: #BCE2FB; z-index: 1;">ຊື່ ແລະ
              ນາມສະກຸນ</th>
            <th class="text-center header-text"
              style="min-width: 120px; position: sticky; top: 0; background-color: #BCE2FB; z-index: 1;">ຕຳແໜ່ງ</th>
            <th class="text-center header-text"
              style="min-width: 150px; position: sticky; top: 0; background-color: #BCE2FB; z-index: 1;">
              ຈຳນວນຊົ່ວໂມງໂອທີທັງໝົດໃນໜຶ່ງເດືອນ</th>
            <th class="text-center header-text"
              style="min-width: 120px; position: sticky; top: 0; background-color: #BCE2FB; z-index: 1;">ຈັດການ</th>
          </tr>
        </thead>
        <tbody>
           <!-- Loading State -->
          <!-- Loading State -->
          <template v-if="loading">
            <tr>
              <td colspan="5" class="text-center py-8">
                <v-progress-circular indeterminate color="primary" size="40"></v-progress-circular>
                <div class="mt-2">ກຳລັງໂຫຼດຂໍ້ມູນ...</div>
              </td>
            </tr>
          </template>

          <!-- Error State -->
          <template v-else-if="error">
            <tr>
              <td colspan="5" class="text-center py-8 red--text">
                <v-icon large color="red lighten-1">mdi-alert-circle-outline</v-icon>
                <div class="mt-2">{{ error }}</div>
                <v-btn small color="primary" class="mt-2" @click="fetchData">
                  ລອງໃໝ່
                </v-btn>
              </td>
            </tr>
          </template>

          <!-- Data Rows -->
          <template v-else-if="paginatedData.length > 0">
            <tr v-for="(item, index) in paginatedData" :key="item.employee_id || item.emp_id || index"
              :class="index % 2 === 0 ? 'odd-row' : 'even-row'">
              <td class="text-center">{{ item.no }}</td>
              <td class="text-left">{{ item.name }}</td>
              <td class="text-center">{{ item.position }}</td>
              <td class="text-center">{{ item.hours }} ຊົ່ວໂມງ</td>
              <td class="text-center">
                <v-btn icon color="#2196F3" @click="handlePrintItem(item)">
                  <v-icon>mdi-printer</v-icon>
                </v-btn>
              </td>
            </tr>
          </template>

          <!-- No Data State -->
          <template v-else>
            <tr>
              <td colspan="100" class="text-center py-8 grey--text">
                <v-icon large color="grey lighten-1">mdi-inbox-arrow-down-outline</v-icon>
                <div class="mt-2">ບໍ່ມີຂໍ້ມູນລາຍງານສຳລັບເດືອນນີ້</div>
                <div class="mt-2 text-caption">Debug: reportData.length = {{ reportData.length }}</div>
                <div class="mt-1 text-caption">Year: {{ year }}, Month: {{ month }}</div>
                <div class="mt-1 text-caption">Loading: {{ loading }}, Error: {{ error }}</div>
                <div class="mt-1 text-caption">First item: {{ reportData[0] ? JSON.stringify(reportData[0]) : 'No data'
                }}</div>
                <div class="mt-1 text-caption">Paginated data length: {{ paginatedData.length }}</div>
                <div class="mt-1 text-caption">First paginated item: {{ paginatedData[0] ?
                  JSON.stringify(paginatedData[0]) : 'No data' }}</div>
                <v-btn small @click="fetchData" class="mt-2">Refresh Data</v-btn>
              </td>
            </tr>
          </template>
        </tbody>
      </template>
    </v-simple-table>

    <!-- Pagination -->
    <div v-if="totalPages > 1" class="pagination-wrapper">
      <v-pagination v-model="currentPage" :length="totalPages" :total-visible="$vuetify.breakpoint.smAndDown ? 5 : 7"
        class="custom-pagination"></v-pagination>
    </div>
  </div>
</template>

<script>
export default {
  name: 'OtFileManagementTable',
  props: {
    year: {
      type: Number,
      required: true,
      default: () => new Date().getFullYear()
    },
    month: {
      type: Number,
      required: true,
      default: () => new Date().getMonth() + 1
    }
  },
  data() {
    return {
      loading: false,
      error: null,
      reportData: [],
      currentPage: 1,
      itemsPerPage: 8
    }
  },
  computed: {
    totalPages() {
      return Math.ceil(this.reportData.length / this.itemsPerPage)
    },
    paginatedData() {
      const start = (this.currentPage - 1) * this.itemsPerPage
      const end = start + this.itemsPerPage
      const source = Array.isArray(this.reportData) ? this.reportData : []
      const slicedData = source.slice(start, end)

      return slicedData.map((item, index) => ({
        ...item,
        no: start + index + 1,
        name: item.full_name || `${item.first_name || ''} ${item.last_name || ''}`.trim(),
        position: item.role_name || 'ບໍ່ລະບຸ',
        hours: item.total_hours_in_month || item.total_hours || 0
      }))
    }
  },
  watch: {
    year: {
      handler() {
        this.currentPage = 1
        this.fetchData()
      },
      immediate: false
    },
    month: {
      handler() {
        this.currentPage = 1
        this.fetchData()
      },
      immediate: false
    }
  },
  async mounted() {
    console.log('Component mounted with props:', { year: this.year, month: this.month })

    // Check if user is authenticated
    if (process.client) {
      const token = localStorage.getItem('token')
      console.log('Token exists:', !!token)
      if (!token) {
        this.error = 'ບໍ່ມີການເຂົ້າສູ່ລະບົບ'
        return
      }
    }

    await this.fetchData()
  },
  methods: {
    async fetchData() {
      console.log('Fetching data for year:', this.year, 'month:', this.month)
      this.loading = true
      this.error = null
      this.currentPage = 1

      try {
        const payload = {
          year: this.year,
          month: this.month
        }
        console.log('Sending payload to API:', payload)
        const response = await this.$store.dispatch('manage_ot/viewAllOTByMonth', payload)

        console.log('API Response:', response)

        if (response.success) {
          // Prefer monthly_summary for table display; fallback to daily_records
          const message = response.message || {}
          this.reportData = Array.isArray(message.monthly_summary)
            ? message.monthly_summary
            : Array.isArray(message.daily_records)
              ? message.daily_records
              : []
          console.log('Report data set:', this.reportData)
          console.log('First item structure:', this.reportData[0])
          console.log('Full response message:', response.message)
        } else {
          this.error = response.message || 'ບໍ່ສາມາດໂຫຼດຂໍ້ມູນໄດ້'
          this.reportData = []
          console.log('API returned error:', this.error)
        }
      } catch (error) {
        console.error('Error fetching OT data:', error)
        this.error = 'ບໍ່ມີຂໍ້ມູນການເຮັດ OT'
        this.reportData = []
      } finally {
        this.loading = false
        console.log('Loading finished. Report data length:', this.reportData.length)
      }
    },

    handlePrintItem(item) {
      this.$emit('print-item', item)
    },

    getAllDataForPrint() {
      const source = Array.isArray(this.reportData) ? this.reportData : []
      const mapped = source.map((item, idx) => ({
        ...item,
        no: idx + 1,
        name: item.full_name || `${item.first_name || ''} ${item.last_name || ''}`.trim(),
        position: item.role_name || 'ບໍ່ລະບຸ',
        hours: item.total_hours_in_month || item.total_hours || 0
      }))
      this.$emit('print-all', mapped)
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
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  max-height: 70vh;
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
  position: sticky;
  bottom: 0;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 16px 0;
  background-color: #fff;
  border-top: 1px solid #EAEAEA;
  z-index: 2;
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