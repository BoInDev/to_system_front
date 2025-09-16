<!-- components/PrintDialog.vue -->
<template>
  <v-dialog :value="value" @input="$emit('input', $event)" max-width="1200px" content-class="elevation-0" persistent
    scrollable>
    <div class="print-dialog-container">

      <div class="print-settings-panel">
        <div class="settings-header">
          <div class="header-text">
            <h2 class="title">ພິມ</h2>
            <p class="subtitle">ລວມທັງໝົດ: {{ itemsToPrint.length }} ໜ້າ</p>
          </div>
          <v-btn icon><v-icon>mdi-help-circle-outline</v-icon></v-btn>
        </div>

        <div class="settings-body">
          <label class="setting-label">ເຄື່ອງພິມ</label>
          <v-select :items="[
            'EPSON5580A4 (L3250 Series)',
            'ສົ່ງໄປທີ່ OneNote',
            'Microsoft Print to PDF',
          ]" v-model="settings.printer" outlined dense hide-details class="mb-4"></v-select>
          <label class="setting-label">ຈຳນວນສຳເນົາ</label>
          <v-text-field v-model.number="settings.copies" type="number" min="1" outlined dense hide-details
            class="mb-4"></v-text-field>
          <label class="setting-label">ຮູບແບບເອກະສານ</label>
          <v-radio-group v-model="settings.layout" row class="mt-0 pt-0 mb-2">
            <v-radio label="ຕັ້ງ" value="portrait"></v-radio>
            <v-radio label="ນອນ" value="landscape"></v-radio>
          </v-radio-group>
          <label class="setting-label">ໜ້າ</label>
          <v-radio-group v-model="settings.pages" class="mt-0 pt-0 mb-2">
            <v-radio label="ທັງໝົດ" value="all"></v-radio>
            <v-radio value="custom" class="custom-pages-radio">
              <template v-slot:label>
                <v-text-field v-model="settings.customPagesRange" placeholder="ເຊັ່ນ: 1-5, 8, 11-13" dense hide-details
                  outlined class="custom-pages-input" :disabled="settings.pages !== 'custom'"
                  @focus="settings.pages = 'custom'"></v-text-field>
              </template>
            </v-radio>
          </v-radio-group>
          <label class="setting-label">ຮູບແບບສີ</label>
          <v-select :items="['ດຳຂາວ', 'ສີ']" v-model="settings.color" outlined dense hide-details></v-select>
        </div>
        <v-spacer></v-spacer>
        <div class="settings-actions">
          <v-btn color="primary" depressed dark large @click="handlePrint">
            ພິມ
          </v-btn>
          <v-btn text large @click="$emit('input', false)">ຍົກເລີກ</v-btn>
        </div>
      </div>

      <!-- ======================================================= -->
      <!-- ສ່ວນທີ 2: ໜ້າຕົວຢ່າງເອກະສານ (ດ້ານຂວາ)           -->
      <!-- ======================================================= -->
      <div class="document-preview-panel" id="printable-area">
        <div v-for="(item, index) in itemsToPrint" :key="`page-${item.id || index}`"
          class="document-paper-wrapper printable-page">
          <div class="ot-document-content">
            <!-- ສ່ວນຫົວເອກະສານ -->
            <div class="document-top-section">
              <div class="logo-container">
                <Logo />
              </div>
              <div class="doc-title-group">
                <div class="doc-header">
                  <p>ສາທາລະນະລັດ ປະຊາທິປະໄຕ ປະຊາຊົນລາວ</p>
                  <p>ສັນຕິພາບ ເອກະລາດ ປະຊາທິປະໄຕ ເອກະພາບ ວັດທະນາຖາວອນ</p>
                </div>
                <h3 class="main-title">
                  ໃບນຳສະເໜີຂໍເບີກເງິນລ່ວງເວລາ (OT) ປະຈຳເດືອນ {{ month }}/{{ year }}
                </h3>
              </div>
              <div class="header-placeholder"></div>
            </div>

            <div class="info-line">
              <div class="info-item">
                ຊື່-ນາມສະກຸນ: <span class="value">{{ resolvedName(item) }}</span>
              </div>
              <div class="info-item">
                ຕຳແໜ່ງ: <span class="value">
                  <p>ວິຊາການ</p>
                </span>
              </div>
              <div class="info-item">
                ຫນ່ວຍງານ: <span class="value">{{ resolvedPosition(item) }}</span>
              </div>
            </div>

            <table class="ot-table mt-0">
              <thead>
                <tr>
                  <th style="width: 10%">ລ/ດ</th>
                  <th style="width: 10%">ວັນ</th>
                  <th style="width: 25%">
                    ເວລາລ່ວງເວລາ <br />
                    (ເລີ່ມ - ສິ້ນສຸດ)
                  </th>
                  <th style="width: 15%">ຈຳນວນຊົ່ວໂມງ</th>
                  <th style="width: 15%">ວັນ/ເດືອນ/ປີ</th>
                  <th style="width: 25%">ເຊັນລາຍເຊັນ ຫົວໜ້າແຜນການ</th>
                </tr>
              </thead>
              <tbody>
                <template v-if="resolvedRecords(item).length > 0">
                  <tr v-for="(record, rec_index) in resolvedRecords(item)" :key="`record-${rec_index}`">
                    <td>{{ rec_index + 1 }}</td>
                    <td>{{ record.date }}</td>
                    <td>{{ record.time_range }}</td>
                    <td>{{ record.hours }}</td>
                    <td>{{ record.full_date }}</td>
                    <td></td>
                  </tr>
                </template>
                <tr v-for="i in 9 - resolvedRecords(item).length" :key="`empty-${i}`">
                  <td>{{ resolvedRecords(item).length + i }}</td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
              </tbody>
              <tfoot>
                <tr>
                  <td colspan="2" class="text-right pr-2">ລວມຊົ່ວໂມງ:</td>
                  <td class="text-center total-hours">{{ totalHoursForItem(item) }}</td>
                  <td colspan="2" class="text-left pl-2">ຊົ່ວໂມງ</td>
                </tr>
              </tfoot>
            </table>

            <div class="document-bottom-section">
              <div class="doc-footer">
                <p><strong>ຂໍ້ຄວນສັງເກດ:</strong></p>
                <p>
                  1. ກ່ອນຈະເບີກຈ່າຍວຽກງານລ່ວງເວລາ, ພະນັກງານຕ້ອງຖືກກວດກາ ແລະ
                  ອະນຸມັດໂດຍຫົວໜ້າພະແນກງານ ຫຼື ຄະນະຮັບຜິດຊອບວຽກງານຕ່າງໆ.
                  ບໍ່ສົມຄວນໃຫ້ຜູ້ທີ່ບໍ່ຖືກຕ້ອງໄດ້ຈ່າຍເງິນກ່ອນການກວດກາຢ່າງຖືກຕ້ອງ.
                  ຄວາມຮັບຜິດຊອບຂອງພະນັກງານເອງ.
                </p>
                <p>2. ຄິດໄລ່ເງິນໃຫ້ແມ່ນຍຳຕາມເວລາເຮັດວຽກຕົວຈິງ.</p>
              </div>

              <div class="signature-container">
                <div class="signature-box">
                  <p class="signature-title">ກວດສອບໂດຍ</p>
                  <div class="signature-space"></div>
                  <p>ພະແນກບໍລິຫານ ແລະບຸກຄະລາກອນ</p>
                </div>
                <div class="signature-box">
                  <p class="signature-title">ອະນຸມັດໂດຍ</p>
                  <div class="signature-space"></div>
                  <p>ຫົວໜ້າແຜນການ</p>
                </div>
                <div class="signature-box">
                  <p>ນະຄອນຫຼວງວຽງຈັນ, ວັນທີ ...............</p>
                  <p class="signature-title">ຜູ້ນຳສະເໜີ</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </v-dialog>
</template>


<script>
import Logo from "@/components/Logo/Logo.vue";

export default {
  name: "PrintDialog",
  components: {
    Logo,
  },
  props: {
    value: Boolean,
    itemsToPrint: {
      type: Array,
      default: () => [],
      validator: (value) => Array.isArray(value),
    },
    year: {
      type: Number,
      default: () => new Date().getFullYear(),
    },
    month: {
      type: Number,
      default: () => new Date().getMonth() + 1,
    },
  },
  data() {
    return {
      settings: {
        printer: "EPSON5580A4 (L3250 Series)",
        copies: 1,
        layout: "portrait",
        pages: "all",
        customPagesRange: "",
        color: "Black and white",
      },
    };
  },
  computed: {
    pagesToPrint() {
      if (this.settings.pages === "all") {
        return this.itemsToPrint.length;
      }
      if (this.settings.pages === "custom" && this.settings.customPagesRange) {
        return this.parsePageRange(this.settings.customPagesRange).length;
      }
      return 0;
    },
  },
  methods: {
    resolvedName(item) {
      const fromFull = item?.full_name
      const fromJoined = item?.name
      const fromParts = `${item?.first_name || ''} ${item?.last_name || ''}`.trim()
      return fromFull || fromJoined || fromParts || '-'
    },
    resolvedPosition(item) {
      return item?.position || item?.role_name || '-'
    },
    totalHoursForItem(item) {
      if (item && Array.isArray(item.ot_records) && item.ot_records.length > 0) {
        return item.ot_records.reduce((sum, r) => sum + (Number(r.hours) || 0), 0)
      }
      if (item && Array.isArray(item.ot_details) && item.ot_details.length > 0) {
        return item.ot_details.reduce((sum, d) => sum + (Number(d.total_hours_each_day) || Number(d.hours) || 0), 0)
      }
      if (item?.total_hours_in_month != null) return Number(item.total_hours_in_month) || 0
      if (item?.hours != null) return Number(item.hours) || 0
      if (item?.total_hours_each_day != null) return Number(item.total_hours_each_day) || 0
      return 0
    },
    formatDate(dateStr) {
      try {
        const d = new Date(dateStr)
        if (isNaN(d)) return ''
        const y = d.getFullYear()
        const m = String(d.getMonth() + 1).padStart(2, '0')
        const day = String(d.getDate()).padStart(2, '0')
        return `${day}/${m}/${y}`
      } catch {
        return ''
      }
    },
    weekdayName(dateStr) {
      try {
        const d = new Date(dateStr)
        if (isNaN(d)) return ''
        const idx = d.getDay()
        const names = ['ອາທິດ', 'ຈັນ', 'ອັງຄານ', 'ພຸດ', 'ພະຫັດ', 'ສຸກ', 'ເສົາ']
        return names[idx]
      } catch {
        return ''
      }
    },
    formatDateRange(start, end) {
      const s = this.formatDate(start)
      const e = this.formatDate(end)
      if (s && e) return `${s} - ${e}`
      return s || e || ''
    },
    resolvedRecords(item) {
      if (item && Array.isArray(item.ot_records) && item.ot_records.length > 0) {
        return item.ot_records
      }
      if (item && Array.isArray(item.ot_details) && item.ot_details.length > 0) {
        return item.ot_details.map((d) => ({
          date: this.weekdayName(d.ot_date),
          time_range: d.ot_time || d.time_range || '',
          hours: d.total_hours_each_day || d.hours || 0,
          full_date: this.formatDate(d.ot_date)
        }))
      }
      // Fallbacks from monthly summary structures
      const start = item?.ot_date_start
      const end = item?.ot_date_end
      const timeRange = item?.['ເວລາເລີ່ມແລະສິ້ນສຸດ'] || item?.time_range || ''
      const hours = item?.total_hours_in_month || item?.hours || 0
      // Case A: per-day summary row available
      if (item?.ot_date) {
        const perDayHours = item?.total_hours_each_day ?? hours
        return [
          {
            date: this.formatDate(item.ot_date),
            time_range: timeRange,
            hours: perDayHours,
            full_date: this.formatDate(item.ot_date)
          }
        ]
      }
      // Case B: monthly range summary
      if (start || end || timeRange || hours) {
        return [
          {
            date: this.formatDateRange(start, end),
            time_range: timeRange,
            hours: hours,
            full_date: ''
          }
        ]
      }
      return []
    },
    parsePageRange(range) {
      try {
        const pages = new Set();
        const parts = range.split(",").map((part) => part.trim());
        for (const part of parts) {
          if (part.includes("-")) {
            const [start, end] = part.split("-").map((num) => parseInt(num));
            if (!isNaN(start) && !isNaN(end)) {
              for (let i = start; i <= end; i++) {
                if (i > 0 && i <= this.itemsToPrint.length) pages.add(i);
              }
            }
          } else {
            const page = parseInt(part);
            if (!isNaN(page) && page > 0 && page <= this.itemsToPrint.length)
              pages.add(page);
          }
        }
        return Array.from(pages).sort((a, b) => a - b);
      } catch {
        return [];
      }
    },
    handlePrint() {
      if (this.settings.pages === "custom" && !this.settings.customPagesRange) {
        this.$emit("error", "Please specify page range");
        return;
      }
      if (this.pagesToPrint === 0) {
        this.$emit("error", "No pages selected for printing");
        return;
      }
      window.print();
      this.$emit("input", false);
      this.$emit("printed", {
        pages: this.pagesToPrint,
        copies: this.settings.copies,
        layout: this.settings.layout,
        color: this.settings.color,
      });
    },
  },
};
</script>

<style scoped>
/* --- Main Dialog Styles --- */
/* --- Main Dialog Styles --- */
.print-dialog-container {
  display: flex;
  background-color: #fff;
  height: 95vh;
  max-height: 860px;
}

.print-settings-panel {
  width: 380px;
  flex-shrink: 0;
  border-right: 1px solid #dadce0;
  display: flex;
  flex-direction: column;
  background-color: #f8f9fa;
  color: #3c4043;
}

.settings-header {
  padding: 16px 24px;
  border-bottom: 1px solid #dadce0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.title {
  font-size: 1.375rem;
  font-weight: 500;
}

.subtitle {
  font-size: 0.875rem;
  color: #5f6368;
  margin-top: 4px;
}

.settings-body {
  padding: 16px 24px;
}

.setting-label {
  font-size: 0.9rem;
  font-weight: 500;
  color: #202124;
  margin-bottom: 8px;
  display: block;
  text-transform: none;
}

.custom-pages-input {
  margin-left: 8px;
  margin-top: -8px;
}

:deep(.custom-pages-radio .v-label) {
  width: 100%;
}

.settings-actions {
  padding: 16px 24px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 8px;
  background-color: #f8f9fa;
  border-top: 1px solid #dadce0;
}

.settings-actions .v-btn {
  text-transform: none;
  font-weight: 500;
  letter-spacing: normal;
  border-radius: 8px;
}

/* --- Right Panel: Document Preview --- */
.document-preview-panel {
  flex-grow: 1;
  background-color: #e8eaed;
  padding: 32px;
  overflow-y: auto;
}

.document-paper-wrapper {
  background-color: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
  border: 1px solid #dadce0;
  margin: 0 auto;
  width: 100%;
  max-width: 21cm;
  aspect-ratio: 210 / 297;
}

.printable-page {
  margin-bottom: 32px;
}

.printable-page:last-child {
  margin-bottom: 0;
}

/* --- Document Content --- */
.ot-document-content {
  font-family: "Phetsarath OT", "Noto Sans Lao", sans-serif;
  padding: 1.5cm;
  color: #000;
  font-size: 11pt;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.document-top-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.doc-title-group {
  text-align: center;
  flex-grow: 1;
}

.logo-container,
.header-placeholder {
  flex-shrink: 0;
  width: 80px;
}

.logo-container :deep(img) {
  max-width: 100%;
  height: auto;
  display: block;
}

.doc-header {
  line-height: 1.6;
  font-weight: 700;
}

.main-title {
  text-align: center;
  font-size: 14pt;
  font-weight: 700;
  margin: 0;
}

.info-line {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
  font-size: 11pt;
  gap: 20px;
}

.info-item {
  display: flex;
  flex-grow: 1;
  white-space: nowrap;
}

.info-item .value {
  border-bottom: 1.5px;
  width: 100%;
  margin-left: 8px;
  display: inline-block;
  padding: 0 2px;
  min-height: 0.1em;
}

.ot-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 5px;
}

.ot-table th,
.ot-table td {
  border: 1.5px solid #000;
  padding: 4px;
  text-align: center;
  font-size: 10pt;
  vertical-align: middle;
}

.ot-table thead th {
  background-color: #3a5c94;
  color: #fff;
  font-weight: 700;
  padding: 8px;
}

.ot-table tbody tr {
  height: 25px;
}

.ot-table tfoot td {
  border: none;
  font-weight: 700;
  font-size: 11pt;
  padding: 12px 4px;
}

.total-hours {
  border-bottom: 1.5px solid #000 !important;
  border-top: 1.5px solid #000 !important;
}

.document-bottom-section {
  margin-top: 24px;
}

.doc-footer {
  font-size: 10pt;
  line-height: 1.5;
  margin-top: 2px;
}

.signature-container {
  display: flex;
  justify-content: space-between;
  width: 100%;
  margin-top: 2px;
  padding-left: 32px;
  padding-right: 32px;
  box-sizing: border-box;
}

.signature-box {
  text-align: center;
}

.signature-space {
  height: 2px;
}

.signature-title {
  font-weight: bold;
}

/* --- Media print --- */
@media print {
  * {
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }

  @page {
    size: A4 portrait;
    margin: 5mm;
  }

  body * {
    visibility: hidden;
  }

  #printable-area,
  #printable-area * {
    visibility: visible;
  }

  .print-dialog-container {
    position: absolute;
    left: 0;
    top: 5mm;
    width: 100%;
    height: auto;
    overflow: visible;
    background-color: white;
  }

  .print-settings-panel {
    display: none;
  }

  .document-preview-panel {
    padding: 0;
    background-color: white;
  }

  .document-paper-wrapper {
    box-shadow: none;
    border: none;
    width: 100%;
    height: 100%;
    margin: 0;
    page-break-after: always;
  }

  .printable-page:last-child {
    page-break-after: auto;
  }
}
</style>
