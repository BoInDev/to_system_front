<template>
  <!-- Main row for the header, aligning items vertically in the center -->
  <v-row align="center" class="pa-4 header-container no-gutters">

    <!-- Left Column: Month Selector -->
    <v-col cols="12" sm="4" class="d-flex justify-start">
      <v-select
        :items="months"
        v-model="selectedMonth"
        solo
        flat
        hide-details
        background-color="white"
        prefix="ເດືອນປັດຈຸບັນ :"
        class="month-select"
        style="max-width: 250px;"
      ></v-select>
    </v-col>

    <!-- Center Column: Month Title -->
    <v-col cols="12" sm="4" class="text-center">
      <h2 class="text-h4 font-weight-bold">August</h2>
    </v-col>

    <!-- Right Column: Action Button -->
    <v-col cols="12" sm="4" class="d-flex justify-end">
      <v-btn color="#395f8f" dark depressed rounded>
        <v-icon left>mdi-clock-outline</v-icon>
        ເບິ່ງຈຳນວນຊົ່ວໂມງ
      </v-btn>
    </v-col>

  </v-row>
</template>

<script>
export default {
  name: 'CalendarHeader',
  data: () => ({
    // The v-model for the month selector.
    selectedMonth: 'ສິງຫາ', // 'August' in Lao
    // The list of months for the selector in Lao.
    months: [
      'ມັງກອນ', 'ກຸມພາ', 'ມີນາ', 'ເມສາ', 'ພຶດສະພາ', 'ມິຖຸນາ',
      'ກໍລະກົດ', 'ສິງຫາ', 'ກັນຍາ', 'ຕຸລາ', 'ພະຈິກ', 'ທັນວາ'
    ],
  }),
}
</script>

<style scoped>
/* Sets the light blue background for the entire header */
.header-container {
  background-color: #f5f8fa;
}

/* Style for the month selector dropdown on the left */
.month-select {
  border-radius: 8px; /* Rounded corners for the white background */
}

/* Using ::v-deep to style the inner parts of the Vuetify component */
::v-deep .month-select .v-input__slot {
  padding-left: 12px !important; /* Add some space for the prefix */
  box-shadow: 0px 2px 4px -1px rgba(0,0,0,0.06), 0px 4px 5px 0px rgba(0,0,0,0.04), 0px 1px 10px 0px rgba(0,0,0,0.02);
}

::v-deep .month-select .v-text-field__prefix {
  color: rgba(0, 0, 0, 0.6); /* Slightly grey out the prefix text */
  padding-right: 4px;
}

::v-deep .month-select .v-select__selection {
  font-weight: bold; /* Make the selected month bold */
}

/* Style the title in the middle */
h2 {
  color: #333;
}

/* Style the button on the right */
.v-btn {
  text-transform: none; /* Prevent button text from being all caps */
  font-size: 1rem;
}
</style>
