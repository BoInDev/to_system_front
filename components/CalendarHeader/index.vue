<!-- components/CalendarHeader.vue -->
<template>
  <v-sheet color="transparent">
    <v-row align="center" justify="space-between" no-gutters>
      <!-- Month Selector -->
      <v-col cols="12" md="auto">
        <v-select
          :items="laoMonths"
          v-model="selectedMonth"
          label="ເດືອນປັດຈຸບັນ :"
          dense
          solo
          hide-details
          class="month-select"
          flat
          background-color="white"
          style="max-width: 250px;"
        ></v-select>
      </v-col>

      <!-- Month Title -->
      <v-col cols="12" md="4" class="text-center d-none d-md-block">
        <span class="text-h4 font-weight-medium">August</span>
      </v-col>

      <!-- Action Button that emits an event on click -->
      <v-col cols="12" md="auto" class="text-right mt-3 mt-md-0">
        <v-btn
          color="#1976D2"
          dark
          depressed
          @click="$emit('show-summary')"
          class="summary-btn"
          height="48"
        >
          <v-icon left>mdi-clock-outline</v-icon>
          ເບິ່ງຈຳນວນຊົ່ວໂມງ
        </v-btn>
      </v-col>
    </v-row>
  </v-sheet>
</template>

<script>
export default {
  name: 'CalendarHeader',
  data() {
    return {
      selectedMonth: 'ສິງຫາ',
      laoMonths: ['ມັງກອນ', 'ກຸມພາ', 'ມີນາ', 'ເມສາ', 'ພຶດສະພາ', 'ມິຖຸນາ', 'ກໍລະກົດ', 'ສິງຫາ', 'ກັນຍາ', 'ຕຸລາ', 'ພະຈິກ', 'ທັນວາ'],
    };
  },
}
</script>

<style scoped>
.summary-btn {
  text-transform: none;
  font-size: 0.95rem;
  border-radius: 8px;
  font-weight: 500;
}

.month-select {
  border-radius: 8px;
}

::v-deep .month-select .v-input__slot {
  box-shadow: none !important;
  border: 1px solid #ddd;
}
::v-deep .month-select .v-label {
  color: rgba(0,0,0,0.6);
  font-weight: 500;
}
</style>
