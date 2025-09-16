<template>
  <v-dialog :value="value" @input="$emit('input', $event)" max-width="1200px" content-class="elevation-0" persistent
    scrollable>
    <div class="print-dialog-container">
      <!-- ======================================================= -->
      <!-- ສ່ວນທີ 1: ແຜງຄວບຄຸມການພິມ (ດ້ານซ้าย) - เหมือนเดิม -->
      <!-- ======================================================= -->
      <div class="print-settings-panel">
        <div class="settings-header">
          <div class="header-text">
            <h2 class="title">Print</h2>
            <p class="subtitle">Total: 1 sheet of paper</p>
          </div>
          <v-btn icon><v-icon>mdi-help-circle-outline</v-icon></v-btn>
        </div>

        <div class="settings-body">
          <label class="setting-label">Printer</label>
          <v-select :items="['EPSON55B0A4 (L3250 Series)', 'Microsoft Print to PDF']" v-model="settings.printer"
            outlined dense hide-details class="mb-4"></v-select>
          <label class="setting-label">Copies</label>
          <v-text-field v-model.number="settings.copies" type="number" min="1" outlined dense hide-details
            class="mb-4"></v-text-field>
          <label class="setting-label">Layout</label>
          <v-radio-group v-model="settings.layout" row class="mt-0 pt-0 mb-2">
            <v-radio label="Portrait" value="portrait"></v-radio>
            <v-radio label="Landscape" value="landscape"></v-radio>
          </v-radio-group>
          <label class="setting-label">Pages</label>
          <v-radio-group v-model="settings.pages" class="mt-0 pt-0 mb-2">
            <v-radio label="All" value="all"></v-radio>
            <v-radio value="custom" class="custom-pages-radio">
              <template v-slot:label>
                <v-text-field v-model="settings.customPagesRange" placeholder="e.g. 1-5, 8, 11-13" dense hide-details
                  outlined class="custom-pages-input" :disabled="settings.pages !== 'custom'"
                  @focus="settings.pages = 'custom'"></v-text-field>
              </template>
            </v-radio>
          </v-radio-group>
          <label class="setting-label">Color</label>
          <v-select :items="['Black and white', 'Color']" v-model="settings.color" outlined dense
            hide-details></v-select>
        </div>
        <v-spacer></v-spacer>
        <div class="settings-actions">
          <v-btn color="primary" depressed dark large @click="handlePrint">
            Print
          </v-btn>
          <v-btn text large @click="$emit('input', false)">Cancel</v-btn>
        </div>
      </div>

      <!-- ======================================================= -->
      <!-- ສ່ວນທີ 2: ໜ້າຕົວຢ່າງເອກະສານ (ด้านขวา) - เอาฟอร์มของคุณมาใส่ -->
      <!-- ======================================================= -->
      <div class="document-preview-panel">
        <div class="document-paper-wrapper" id="printable-area">
          <div class="print-content">
            <!-- Header Section -->
            <div class="header justify-center">
              <div class="header-text-content">
                <span>ສາທາລະນະລັດ ປະຊາທິປະໄຕ ປະຊາຊົນລາວ</span>
                <span>ສັນຕິພາບ ເອກະລາດ ປະຊາທິປະໄຕ ເອກະພາບ ວັດທະນາຖາວອນ</span>
              </div>
            </div>
            <div class="logo-container">
              <Logo />
            </div>

            <!-- Title Section - ทำให้เป็น Dynamic -->
            <h2 class="title">{{ documentTitle }}</h2>

            <!-- Info Section - ปล่อยว่างไว้ตามฟอร์ม -->
            <div class="info-section">
              <span>ເລກທີ: ............../ອທອ</span>
              <span>ນະຄອນຫຼວງວຽງຈັນ,ວັນທີ: .........................</span>
            </div>

            <!-- Table Section - แสดงข้อมูลจาก Props -->
            <table class="print-table">
              <thead>
                <tr>
                  <th>ລຳດັບ</th>
                  <th>ຊື່ ແລະ ນາມ ສະກຸນ</th>
                  <th>ຕຳແໜ່ງ</th>
                  <th>ວັນ, ເດືອນ, ປີ</th>
                  <th>ຊ່ວງ ໂມງ ເຮັດ ວຽກ</th>
                  <th>ລວມ ຊົ່ວໂມງ</th>
                  <th>ລາຍເຊັນ ພ/ງ</th>
                  <th>ລາຍເຊັນຫົວຫນ້າສາຍງານ</th>
                </tr>
              </thead>
              <tbody>
                <!-- แสดงข้อมูลจริงที่ได้รับมา -->
                <tr v-for="(item, index) in items" :key="item.id">
                  <td class="text-center">{{ index + 1 }}</td>
                  <td>{{ item.name }}</td>
                  <td>{{ item.position }}</td>
                  <td>{{ dateRangeText }}</td>
                  <td>{{ item.timeRange }}</td>
                  <td>{{ item.totalHours }}</td>
                  <td></td>
                  <td></td> <!-- ช่องลายเซ็น -->
                </tr>
                <!-- สร้างแถวว่างที่เหลือให้ครบ 9 แถว -->
                <tr v-for="n in (9 - items.length)" :key="`empty-${n}`">
                  <td class="text-center">{{ items.length + n }}</td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
              </tbody>
            </table>

            <!-- Footer Section -->
            <div class="footer">
              <!-- <div class="summary">
                <span>ລວມ ຈຳນວນ ຊົ່ວໂມງ ທັງໝົດ:</span>
                <span class="total-hours">{{ totalHours }}</span>
                <span>ຊົ່ວໂມງ</span>
              </div> -->
              <div class="agreement">
                <p><strong>ຜູ້ອຳນວຍການ</strong></p>
                <p><strong>ພະແນກບໍລິຫານ ແລະ ບຸກຄະລາກອນ</strong></p>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </v-dialog>
</template>

<script>
export default {
  name: 'ReportPrintDialog',
  props: {
    value: Boolean, // สำหรับ v-model
    items: {
      type: Array,
      default: () => [],
    },
    startDate: {
      type: String,
      default: '',
    },
    endDate: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      settings: {
        printer: 'EPSON55B0A4 (L3250 Series)',
        copies: 1,
        layout: 'portrait',
        pages: 'all',
        customPagesRange: '',
        color: 'Black and white',
      },
    }
  },
  computed: {
    documentTitle() {
      const fmt = (v) => {
        if (!v) return ''
        const d = new Date(v)
        if (!isNaN(d.getTime())) {
          const dd = String(d.getDate()).padStart(2, '0')
          const mm = String(d.getMonth() + 1).padStart(2, '0')
          const yyyy = String(d.getFullYear())
          return `${dd}/${mm}/${yyyy}`
        }
        const parts = String(v).split('T')[0].split('-')
        if (parts.length === 3) {
          const [yyyy, mm, dd] = parts
          return `${dd}/${mm}/${yyyy}`
        }
        return String(v)
      }
      const start = fmt(this.startDate)
      const end = fmt(this.endDate)
      if (!start && !end) {
        return 'ໃບສະເໜີເບີກ ເງິນລ່ວງເວລາ (OT)'
      }
      const rangeText = start && end ? `${start} - ${end}` : start || end
      return `ໃບສະເໜີເບີກ ເງິນລ່ວງເວລາ (OT) ${rangeText}`
    },
    dateRangeText() {
      const fmt = (v) => {
        if (!v) return ''
        const d = new Date(v)
        if (!isNaN(d.getTime())) {
          const dd = String(d.getDate()).padStart(2, '0')
          const mm = String(d.getMonth() + 1).padStart(2, '0')
          const yyyy = String(d.getFullYear())
          return `${dd}/${mm}/${yyyy}`
        }
        const parts = String(v).split('T')[0].split('-')
        if (parts.length === 3) {
          const [yyyy, mm, dd] = parts
          return `${dd}/${mm}/${yyyy}`
        }
        return String(v)
      }
      const start = fmt(this.startDate)
      const end = fmt(this.endDate)
      return start && end ? `${start} - ${end}` : start || end || ''
    },
    totalHours() {
      // คำนวณผลรวมของ totalHours
      return this.items.reduce((sum, item) => {
        // ดึงเฉพาะตัวเลขออกจาก string เช่น "21 ຊົ່ວໂມງ" -> 21
        const hours = parseFloat(item.totalHours)
        return sum + (isNaN(hours) ? 0 : hours)
      }, 0)
    },
  },
  methods: {
    handlePrint() {
      window.print()
      this.$emit('input', false) // ปิด Dialog หลังสั่งพิมพ์
    },
    formatDate() {
      return this.dateRangeText
    },
  },
}
</script>

<style scoped>
* {
  font-family: 'Phetsarath OT', sans-serif;
}

/* นำ Style จาก PrintDialog.vue มาใช้ */
/* --- Main Dialog Styles --- */
.print-dialog-container {
  display: flex;
  background-color: #fff;
  height: 95vh;
  max-height: 900px;
  /* เพิ่มความสูงเล็กน้อย */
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

.settings-header .title {
  font-family: 'Phetsarath OT', sans-serif;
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
  overflow-y: auto;
}

.setting-label {
  font-size: 0.9rem;
  font-weight: 500;
  color: #202124;
  margin-bottom: 8px;
  display: block;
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
  border-top: 1px solid #dadce0;
}

.settings-actions .v-btn {
  text-transform: none;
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
  width: 21cm;
  /* A4 width */
  height: 29.7cm;
  /* A4 height */
}

/* --- นำ Style จาก PrintForm.vue มาปรับใช้ --- */
.print-content {
  font-family: 'Phetsarath OT', sans-serif;
  padding: 1.5cm;
  color: #000;
  background-color: #fff;
  height: 100%;
  box-sizing: border-box;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
}

.header-text-content {
  display: flex;
  flex-direction: column;
  text-align: center;
  font-weight: bold;
}

.logo-container {
  text-align: left;
}

.logo {
  max-width: 150px;
  height: auto;
}

.print-content .title {
  text-align: center;
  font-size: 1.2em;
  font-weight: bold;
  margin-bottom: 20px;
}

.info-section {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
}

.print-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 20px;

}

.print-table th,
.print-table td {
  border: 1px solid #000;
  padding: 3px;
  text-align: left;
  font-size: 0.9em;
  vertical-align: middle;
}

.print-table th {
  text-align: center;
  ;
  background-color: #0A5182 !important;
  color: white !important;
  -webkit-print-color-adjust: exact !important;
  print-color-adjust: exact !important;
}


.print-table td {
  height: 30px;
  width: auto;
}

.text-center {
  text-align: center;
}

.footer .summary {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  font-weight: bold;
  margin-bottom: 20px;
}

.total-hours {
  border-bottom: 1px dotted #000;
  padding: 0 20px;
  margin: 0 10px;
}

.agreement {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
  margin-top: 40px;
  font-size: 1em;
  width: 100%;
}

.agreement p {
  font-size: medium;
  font-weight: bold;
  margin: 0;
}


/* --- สไตล์สำหรับการพิมพ์จริง (@media print) --- */
@media print {
  * {
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }

  @page {
    size: A4 portrait;
    margin: 0;
  }

  body * {
    visibility: hidden;
  }

  #printable-area,
  #printable-area * {
    visibility: visible;
  }

  .print-dialog-container,
  .document-preview-panel {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: auto;
    overflow: visible;
    background-color: blue;
    padding: 0;
  }

  .print-settings-panel {
    display: none;
  }

  .document-paper-wrapper {
    box-shadow: none;
    border: none;
    width: 100%;
    height: 100%;
    margin: 0;
  }
}
</style>
