<!-- components/OtSummaryDialog.vue -->
<template>
  <v-dialog :value="value" @input="$emit('input', $event)" max-width="750px" persistent>
    <v-card>
      <v-card-title class="pa-4">
        <span class="headline text-center flex-grow-1">ລວມຈຳນວນຊົ່ວໂມງ OT</span>
        <v-btn icon @click="$emit('input', false)">
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </v-card-title>

      <v-card-text class="pt-2">
        <v-data-table
          :headers="headers"
          :items="otData"
          hide-default-footer
          class="elevation-0 ot-summary-table"
        >
        </v-data-table>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  name: 'OtSummaryModal',
  props: {
    value: {
      type: Boolean,
      required: true,
    },
  },
  data() {
    return {
      headers: [
        { text: 'ຊື່ ແລະ ນາມສະກຸນ', align: 'start', sortable: false, value: 'name', cellClass: 'name-col' },
        { text: 'ຊ່ວງໄລຍະເວລາແຕ່ຈັກໂມງຫາ ຈັກໂມງ', align: 'center', sortable: false, value: 'timeRange' },
        { text: 'ຈຳນວນຊົ່ວໂມງ', align: 'center', sortable: false, value: 'hours' },
      ],
      otData: [
        { name: 'ເພັດສິນພູ', timeRange: '18:00 - 21:00', hours: '3 ຊົ່ວໂມງ' },
        { name: 'ວິໄລ', timeRange: '18:00 - 21:00', hours: '6 ຊົ່ວໂມງ' },
        { name: 'Meena', timeRange: '18:00 - 21:00', hours: '3 ຊົ່ວໂມງ' },
        { name: 'ທະນູທອງ', timeRange: '18:00 - 21:00', hours: '9 ຊົ່ວໂມງ' },
      ],
    };
  },
};
</script>

<style scoped>
.headline {
  font-size: 1.25rem !important;
  font-weight: 500;
  color: #333;
}
::v-deep .ot-summary-table .v-data-table-header th {
  background-color: #f7f7f7;
  font-weight: bold !important;
  font-size: 0.9em !important;
  color: #333 !important;
}
::v-deep .ot-summary-table td {
    font-size: 0.9em;
}
::v-deep .ot-summary-table .name-col {
    width: 30%;
}
</style>
