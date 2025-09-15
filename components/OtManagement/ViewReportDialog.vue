<template>
  <v-dialog :value="value" @input="$emit('input', $event)" max-width="700px">
    <v-card v-if="hasContent">
      <v-card-title class="text-h6 font-weight-light">
        ລາຍລະອຽດ
        <v-spacer></v-spacer>
        <v-btn icon @click="$emit('input', false)">
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </v-card-title>
      <v-divider></v-divider>

      <v-card-text class="pt-4">
        <template v-if="hasOtRecords">
          <div class="mb-3">
            <span class="font-weight-bold">OT ປະຈໍາວັນ:</span>
            <span class="ml-2">{{ otDateRangeText }}</span>
          </div>

          <div>
            <div v-for="(row, idx) in otRecords" :key="idx" class="mb-2">
              <div class="d-flex justify-space-between align-center">
                <div>
                  <span class="font-weight-bold">{{ row.first_name }} {{ row.last_name }}</span>
                  <span class="ml-2 grey--text">(ID: {{ row.employee_id }})</span>
                </div>
                <div class="text-right">
                  <span class="font-weight-bold">{{ row.total_hours_in_month }} ຊົ່ວໂມງ</span>
                </div>
              </div>
              <div class="grey--text text--darken-1">
                <span class="font-weight-medium">ວັນທີ:</span>
                <span class="ml-1">{{ perRowDateText(row) }}</span>
              </div>
              <div class="grey--text text--darken-1">
                {{ row.ເວລາເລີ່ມແລະສິ້ນສຸດ }}
              </div>
              <v-divider class="my-2"></v-divider>
            </div>
          </div>
        </template>

        <template v-else-if="logData">
          <div class="mb-3">
            <span class="font-weight-bold">ປະເພດລາຍງານ:</span>
            <span class="ml-2">{{ displayLogType }}</span>
          </div>

          <div class="mb-3" v-if="Object.keys(filteredNotes).length > 0">
            <p class="font-weight-bold mb-1">ບັນທຶກ:</p>
            <div class="pl-4">
              <div v-for="(note, bank) in filteredNotes" :key="bank" class="mb-1">
                <span class="font-weight-medium primary--text">{{ bank }}:</span>
                <span class="ml-2">{{ note }}</span>
              </div>
            </div>
          </div>

          <v-divider class="my-3"></v-divider>

          <div>
            <span class="font-weight-bold">ຜູ້ສ້າງ:</span>
            <span class="ml-2">{{ logData.creator }}</span>
          </div>
          <div>
            <span class="font-weight-bold">ວັນທີ:</span>
            <span class="ml-2">{{ formattedTimestamp }}</span>
          </div>
        </template>
      </v-card-text>

      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="grey" text @click="$emit('input', false)">
          ປິດ
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  name: 'ViewReportDialog',
  props: {
    value: {
      type: Boolean,
      required: true,
    },
    logData: {
      type: Object,
      default: () => null,
    },
    otRecords: {
      type: Array,
      default: () => [],
    },
    dateRangeText: {
      type: String,
      default: '',
    }
  },
  computed: {
    hasOtRecords() {
      return Array.isArray(this.otRecords) && this.otRecords.length > 0;
    },
    hasContent() {
      return this.hasOtRecords || !!this.logData;
    },
    formattedTimestamp() {
      if (!this.logData || !this.logData.createdAt) {
        return 'N/A';
      }
      const date = new Date(this.logData.createdAt);
      return date.toLocaleString('en-GB').replace(',', '');
    },

    filteredNotes() {
      if (!this.logData || !this.logData.notes) {
        return {};
      }
      const entries = Object.entries(this.logData.notes);
      const filteredEntries = entries.filter(([key, value]) => {
        return value && value.trim() !== '';
      });
      return Object.fromEntries(filteredEntries);
    },

    // [ADDED] ເພີ່ມ computed property ນີ້ເພື່ອແປງຄ່າ logType
    displayLogType() {
      if (!this.logData || !this.logData.logType) {
        return 'ບໍ່ລະບຸ'; // ຄ່າ default ຖ້າບໍ່ມີຂໍ້ມູນ
      }
      switch (this.logData.logType) {
        case 'type_a':
          return 'ສະຫຼະ 6 ໂຕ';
        case 'type_b':
          return 'ຫວຍລາສີ';
        default:
          // ກໍລະນີມີ type ອື່ນໆທີ່ບໍ່ຮູ້ຈັກ, ໃຫ້ສະແດງຄ່າເດີມ
          return this.logData.logType;
      }
    },
    otDateRangeText() {
      return this.dateRangeText || '';
    }
  },
  methods: {
    perRowDateText(row) {
      const s = row.ot_date_start;
      const e = row.ot_date_end;
      if (!s && !e) return '';
      if (s === e || !e) return s;
      if (!s) return e;
      return `${s} → ${e}`;
    }
  }
};
</script>

<style scoped>
/* Optional: Add some styles if needed */
</style>
