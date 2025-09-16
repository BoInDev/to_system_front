<template>
  <v-container fluid class="mt-12">
    <!-- 1. ส่วนของหน้าเว็บปกติ จะไม่ถูกพิมพ์ -->
    <ReportsHeader
      :start="startDate"
      :end="endDate"
      :emit-on-mount="false"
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
      :end-date="endDate"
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
      showPrintDialog: false,
      startDate: new Date().toISOString().split('T')[0], 
      endDate: new Date().toISOString().split('T')[0], 
      allData: [],
      loading: false,
    }
  },
  computed: {
    // Backend already filters by ot_date and ot_date_end.
    // Use the results directly to avoid filtering out rows by parsing strings.
    filteredData() {
      return this.allData;
    }
  },
  methods: {
    async handleDateChange(dateRange) {
      this.startDate = dateRange.start
      this.endDate = dateRange.end
      await this.fetchData()
    },
    formatYmdToDdMMyyyy(value) {
      if (!value) return ''
      // Handle ISO like 2025-09-02T00:00:00.000Z or plain YYYY-MM-DD
      const d = new Date(value)
      if (!isNaN(d.getTime())) {
        const dd = String(d.getDate()).padStart(2, '0')
        const mm = String(d.getMonth() + 1).padStart(2, '0')
        const yyyy = String(d.getFullYear())
        return `${dd}/${mm}/${yyyy}`
      }
      // Fallback simple split
      const parts = String(value).split('T')[0].split('-')
      if (parts.length === 3) {
        const [yyyy, mm, dd] = parts
        return `${dd}/${mm}/${yyyy}`
      }
      return String(value)
    },
    async fetchData() {
      if (!this.startDate || !this.endDate) return
      this.loading = true
      try {
        const res = await this.$store.dispatch('manage_ot/viewReportOT', {
          ot_date: this.startDate,
          ot_date_end: this.endDate,
        })
        const rows = res?.message ?? []
        // Map backend rows to table schema
        this.allData = rows.map((r, index) => ({
          id: index + 1,
          date: (r.ot_date_start === r.ot_date_end)
            ? this.formatYmdToDdMMyyyy(r.ot_date_start)
            : `${this.formatYmdToDdMMyyyy(r.ot_date_start)} → ${this.formatYmdToDdMMyyyy(r.ot_date_end)}`,
          name: `${r.first_name} ${r.last_name || ''}`.trim(),
          position: r.role_name || '-',
          timeRange: r['ເວລາເລີ່ມແລະສິ້ນສຸດ'] || '-',
          totalDays: `${r.total_days_in_month || 0} ມື້`,
          hoursPerDay: '-',
          totalHours: `${r.total_hours_in_month || 0} ຊົ່ວໂມງ`,
        }))
        this.saveReportState()
      } catch (e) {
        this.allData = []
      } finally {
        this.loading = false
      }
    },
    // 6. เปลี่ยน method handlePrint เป็นการเปิด Dialog
    openPrintDialog() {
      this.showPrintDialog = true
    },
    saveReportState() {
      try {
        localStorage.setItem('report_range_v1', JSON.stringify({ start: this.startDate, end: this.endDate }))
        localStorage.setItem('report_data_v1', JSON.stringify(this.allData))
      } catch (_) {}
    },
    loadReportState() {
      try {
        const rangeRaw = localStorage.getItem('report_range_v1')
        if (rangeRaw) {
          const range = JSON.parse(rangeRaw)
          if (range?.start) this.startDate = range.start
          if (range?.end) this.endDate = range.end
        }
        const dataRaw = localStorage.getItem('report_data_v1')
        if (dataRaw) {
          const parsed = JSON.parse(dataRaw)
          if (Array.isArray(parsed)) this.allData = parsed
        }
      } catch (_) {}
    }
  },
  mounted() {
    this.loadReportState()
    // Do not auto-fetch; show cached data until user changes dates
    if (!this.allData.length) {
      this.fetchData()
    }
  }
}
</script>

<style scoped>
</style>
