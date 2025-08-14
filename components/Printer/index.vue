<!-- components/PrintDialog.vue -->
<template>
  <v-dialog
    :value="value"
    @input="$emit('input', $event)"
    max-width="1200px"
    content-class="elevation-0"
    persistent
    scrollable
  >
    <div class="print-dialog-container">
      <!-- ======================================================= -->
      <!-- ส่วนที่ 1: แผงควบคุมการพิมพ์ (Left Panel)             -->
      <!-- ======================================================= -->
      <div class="print-settings-panel">
        <div class="settings-header">
          <div class="header-text">
            <h2 class="title">Print</h2>
            <!-- ทำให้ Subtitle นับจำนวนหน้าอัตโนมัติตามข้อมูลที่ได้รับมา -->
            <p class="subtitle">Total: {{ itemsToPrint.length }} sheet(s) of paper</p>
          </div>
          <v-btn icon><v-icon>mdi-help-circle-outline</v-icon></v-btn>
        </div>

        <div class="settings-body">
          <label class="setting-label">Printer</label>
          <v-select
            :items="['EPSON5580A4 (L3250 Series)', 'Send to OneNote', 'Microsoft Print to PDF']"
            v-model="settings.printer" outlined dense hide-details class="mb-4"
          ></v-select>
          <label class="setting-label">Copies</label>
          <v-text-field
            v-model.number="settings.copies" type="number" min="1"
            outlined dense hide-details class="mb-4"
          ></v-text-field>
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
                <v-text-field
                  v-model="settings.customPagesRange" placeholder="e.g. 1-5, 8, 11-13"
                  dense hide-details outlined class="custom-pages-input"
                  :disabled="settings.pages !== 'custom'" @focus="settings.pages = 'custom'"
                ></v-text-field>
              </template>
            </v-radio>
          </v-radio-group>
          <label class="setting-label">Color</label>
          <v-select
            :items="['Black and white', 'Color']" v-model="settings.color"
            outlined dense hide-details
          ></v-select>
        </div>
        <v-spacer></v-spacer>
        <div class="settings-actions">
          <v-btn color="primary" depressed dark large @click="handlePrint">Print</v-btn>
          <v-btn text large @click="$emit('input', false)">Cancel</v-btn>
        </div>
      </div>

      <!-- ======================================================= -->
      <!-- ส่วนที่ 2: หน้าตัวอย่างเอกสาร (Right Panel)            -->
      <!-- ======================================================= -->
      <div class="document-preview-panel" id="printable-area">

        <!-- *** จุดสำคัญที่สุด: วนลูปสร้างเอกสาร 1 ใบสำหรับแต่ละ 'item' ใน 'itemsToPrint' *** -->
        <div
          v-for="(item, index) in itemsToPrint"
          :key="`page-${item.id || index}`"
          class="document-paper-wrapper printable-page"
        >
          <div class="ot-document-content">
            <!-- Header (ใช้ดีไซน์ใหม่) -->
            <div class="doc-header">
                <p>ສາທາລະນະລັດ ປະຊາທິປະໄຕ ປະຊາຊົນລາວ</p>
                <p>ສັນຕິພາບ ເອກະລາດ ປະຊາທິປະໄຕ ເອກະພາບ ວັດທະນາຖາວອນ</p>
            </div>
            <Logo/>
            <!-- Title -->
            <h3 class="main-title">ໃບສະເໜີຂໍເບີກເງິນລ່ວງເວລາ(OT) ປະຈຳເດືອນ 7/2025</h3>

            <!-- Info Line (ดึงข้อมูลจาก 'item' ที่กำลังวนลูปอยู่) -->
            <div class="info-line">
              <div class="info-item">ຊື່ ແລະ ນາມສະກຸນ: <span class="value">{{ item.name }}</span></div>
              <div class="info-item">ຕຳແໜ່ງ: <span class="value">{{ item.position }}</span></div>
              <div class="info-item">ໜ່ວຍງານ: <span class="value">{{ item.department }}</span></div>
            </div>

            <!-- Table (ดึงข้อมูลจาก 'item' ที่กำลังวนลูปอยู่) -->
            <table class="ot-table">
              <thead>
                <tr>
                  <th style="width: 10%;">ລ/ດ</th>
                  <th style="width: 15%;">ວັນ</th>
                  <th style="width: 25%;">ຊ່ວງໂມງລ່ວງເວລາ <br> (ເລີ່ມໂມງ ຫາ ສີ້ນໂມງ)</th>
                  <th style="width: 15%;">ຈຳນວນຊົ່ວໂມງ</th>
                  <th style="width: 15%;">ວັນ/ເດືອນ/ປີ</th>
                  <th style="width: 25%;">ລາຍເຊັນຫົວໜ້າພະແນກ</th>
                </tr>
              </thead>
              <tbody>
                <!-- วนลูปแสดงรายการ OT ที่มีข้อมูลจริงของ 'item' คนนี้ -->
                <template v-if="item.ot_records && item.ot_records.length > 0">
                  <tr v-for="(record, rec_index) in item.ot_records" :key="`record-${rec_index}`">
                    <td>{{ rec_index + 1 }}</td>
                    <td>{{ record.date }}</td>
                    <td>{{ record.time_range }}</td>
                    <td>{{ record.hours }}</td>
                    <td>{{ record.full_date }}</td>
                    <td></td>
                  </tr>
                </template>
                <!-- วนลูปสร้างแถวว่างที่เหลือให้ครบ 9 แถว -->
                <tr v-for="i in (9 - (item.ot_records?.length || 0))" :key="`empty-${i}`">
                  <td>{{ (item.ot_records?.length || 0) + i }}</td>
                  <td></td><td></td><td></td><td></td><td></td>
                </tr>
              </tbody>
              <tfoot>
                <tr>
                  <td colspan="3" class="text-right pr-4">ລວມຊົ່ວໂມງທັງໝົດ:</td>
                  <td class="text-center total-hours">{{ item.hours || 0 }}</td>
                  <td colspan="2" class="text-left pl-4">ຊົ່ວໂມງ</td>
                </tr>
              </tfoot>
            </table>

            <!-- Footer -->
            <div class="doc-footer">
              <p><strong>ຂໍ້ຕົກລົງ ແລະ ເງື່ອນໄຂ:</strong></p>
              <p>1. ກໍລະນີທີ່ເຮັດວຽກລ່ວງເວລາ...</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </v-dialog>
</template>

<script>
export default {
  name: 'PrintDialog',
  props: {
    value: Boolean,
    itemsToPrint: {
      type: Array,
      default: () => [],
      validator: (value) => Array.isArray(value)
    }
  },
  data() {
    return {
      settings: {
        printer: 'EPSON5580A4 (L3250 Series)',
        copies: 1,
        layout: 'portrait',
        pages: 'all',
        customPagesRange: '',
        color: 'Black and white',
      }
    };
  },
  computed: {
    // คำนวณจำนวนหน้าที่จะพิมพ์จริงตามการตั้งค่า
    pagesToPrint() {
      if (this.settings.pages === 'all') {
        return this.itemsToPrint.length;
      }
      if (this.settings.pages === 'custom' && this.settings.customPagesRange) {
        return this.parsePageRange(this.settings.customPagesRange).length;
      }
      return 0;
    }
  },
  methods: {
    parsePageRange(range) {
      try {
        const pages = new Set();
        const parts = range.split(',').map(part => part.trim());

        for (const part of parts) {
          if (part.includes('-')) {
            const [start, end] = part.split('-').map(num => parseInt(num));
            if (!isNaN(start) && !isNaN(end)) {
              for (let i = start; i <= end; i++) {
                if (i > 0 && i <= this.itemsToPrint.length) {
                  pages.add(i);
                }
              }
            }
          } else {
            const page = parseInt(part);
            if (!isNaN(page) && page > 0 && page <= this.itemsToPrint.length) {
              pages.add(page);
            }
          }
        }

        return Array.from(pages).sort((a, b) => a - b);
      } catch {
        return [];
      }
    },
    handlePrint() {
      // ตรวจสอบความถูกต้องของการตั้งค่า
      if (this.settings.pages === 'custom' && !this.settings.customPagesRange) {
        this.$emit('error', 'Please specify page range');
        return;
      }

      if (this.pagesToPrint === 0) {
        this.$emit('error', 'No pages selected for printing');
        return;
      }

      // ดำเนินการพิมพ์
      window.print();
      this.$emit('input', false);
      this.$emit('printed', {
        pages: this.pagesToPrint,
        copies: this.settings.copies,
        layout: this.settings.layout,
        color: this.settings.color
      });
    },
  },
};
</script>

<style scoped>
/* --- Main Dialog Styles --- */
.print-dialog-container { display: flex; background-color: #fff; height: 95vh; max-height: 860px; }

/* --- Left Panel: Settings --- */
.print-settings-panel { width: 380px; flex-shrink: 0; border-right: 1px solid #dadce0; display: flex; flex-direction: column; background-color: #f8f9fa; color: #3c4043; }
.settings-header { padding: 16px 24px; border-bottom: 1px solid #dadce0; display: flex; justify-content: space-between; align-items: center; }
.title { font-size: 1.375rem; font-weight: 500; }
.subtitle { font-size: 0.875rem; color: #5f6368; margin-top: 4px; }
.settings-body { padding: 16px 24px; }
.setting-label { font-size: 0.9rem; font-weight: 500; color: #202124; margin-bottom: 8px; display: block; text-transform: none; }
.custom-pages-input { margin-left: 8px; margin-top: -8px; }
:deep(.custom-pages-radio .v-label) { width: 100%; }
.settings-actions { padding: 16px 24px; display: flex; justify-content: flex-end; align-items: center; gap: 8px; background-color: #f8f9fa; border-top: 1px solid #dadce0; }
.settings-actions .v-btn { text-transform: none; font-weight: 500; letter-spacing: normal; border-radius: 8px; }

/* --- Right Panel: Document Preview --- */
.document-preview-panel { flex-grow: 1; background-color: #E8EAED; padding: 32px; overflow-y: auto; }
.document-paper-wrapper { background-color: white; box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2); border: 1px solid #dadce0; aspect-ratio: 210 / 297; width: 80%; margin: 0 auto; }

/* Style สำหรับการแสดงผลหลายหน้าใน Preview */
.printable-page { margin-bottom: 32px; }
.printable-page:last-child { margin-bottom: 0; }

/* --- Document Content Styles --- */
.ot-document-content { font-family: 'Phetsarath OT', 'Noto Sans Lao', sans-serif; padding: 1.5cm; color: #000; font-size: 11pt; }
.doc-header { display: flex; flex-direction: column; align-items: center; text-align: center; line-height: 1.6; font-weight: 700; }
.logo { height: 60px; width: auto; margin-top: 8px; margin-bottom: 24px; }
.main-title { text-align: center; font-size: 14pt; font-weight: 700; margin-bottom: 24px; }
.info-line { display: flex; justify-content: space-between; margin-bottom: 20px; font-size: 11pt; gap: 20px; }
.info-item { display: flex; flex-grow: 1; white-space: nowrap; }
.info-item .value { border-bottom: 1.5px dotted #000; width: 100%; margin-left: 8px; display: inline-block; padding: 0 4px; min-height: 1.2em; }
.ot-table { width: 100%; border-collapse: collapse; margin-bottom: 16px; }
.ot-table th, .ot-table td { border: 1.5px solid #000; padding: 6px; text-align: center; font-size: 10pt; vertical-align: middle; }
.ot-table thead th { background-color: #3A5C94; color: #fff; font-weight: 700; padding: 8px; }
.ot-table tbody tr { height: 35px; }
.ot-table tfoot td { border: none; font-weight: 700; font-size: 11pt; padding: 12px 4px; }
.total-hours { border-bottom: 1.5px solid #000 !important; border-top: 1.5px solid #000 !important; }
.doc-footer { font-size: 10pt; line-height: 1.5; margin-top: 24px; }
.text-right { text-align: right; }
.text-left { text-align: left; }
.text-center { text-align: center; }
.pr-4 { padding-right: 16px; }
.pl-4 { padding-left: 16px; }

/* ======================================================= */
/* ส่วนที่ 3: สไตล์สำหรับการพิมพ์จริง (@media print)       */
/* ======================================================= */
@media print {
  /* 1. ซ่อนทุกอย่างในหน้าเว็บก่อน */
  body * {
    visibility: hidden;
  }
  /* 2. แสดงเฉพาะส่วนที่เราต้องการพิมพ์ (และ element ลูกทั้งหมด) */
  #printable-area, #printable-area * {
    visibility: visible;
  }
  /* 3. จัดการ Layout หลักใหม่ */
  .print-dialog-container {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: auto;
    overflow: visible;
    background-color: white;
  }
  /* 4. ซ่อนแผงควบคุมด้านซ้าย */
  .print-settings-panel {
    display: none;
  }
  /* 5. ตั้งค่าพื้นที่แสดงผลให้เต็มหน้ากระดาษ */
  .document-preview-panel {
    padding: 0;
    background-color: white;
  }
  /* 6. ตั้งค่าหน้ากระดาษแต่ละใบ */
  .document-paper-wrapper {
    box-shadow: none;
    border: none;
    width: 100%;
    height: auto; /* ให้ความสูงเป็นไปตามเนื้อหา */
    margin: 0;
    /* *** คำสั่งสำคัญ: ให้ขึ้นหน้าใหม่ทุกครั้งหลังจบ 1 ใบ *** */
    page-break-after: always;
  }
  .printable-page:last-child {
    page-break-after: auto; /* ใบสุดท้ายไม่ต้องขึ้นหน้าใหม่ */
  }
}
</style>
