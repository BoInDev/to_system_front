<template>
  <v-sheet class="calendar-wrapper" elevation="1" rounded="0">
    <v-calendar
      ref="calendar"
      v-model="focus"
      type="month"
      locale="lo"
      :weekday-format="getWeekdayFormat"
      :day-format="formatDay"
      :show-month-on-first="false"
    >
      <!-- ຊ່ອນຫົວປະຕິທິນ -->
      <template v-slot:header></template>

      <template v-slot:day="{ date, day, outside, weekday }">
        <div class="day-cell-content w-154px d-flex flex-column align-center">

          <div
            class="day-header d-flex align-center justify-center"
            :class="{ 'highlight-day': isAugustEighth(date) && !outside }"
          >
            <span class="day-number" :class="{ 'grey--text text--darken-1': outside }">{{ day }}</span>
          </div>

          <div v-if="!outside && isWeekday(weekday)" class="day-cell-content d-flex flex-column pa-1 pt-0">
            <v-select
              placeholder="ເລືອກ"
              dense
              solo
              flat
              hide-details
              background-color="#e3eefc"
              class="custom-inner-select"
              :items="employees"
            ></v-select>
            <v-select
              placeholder="ເລືອກ"
              dense
              solo
              flat
              hide-details
              background-color="#e3eefc"
              class="custom-inner-select"
              :items="employees"
            ></v-select>
          </div>
        </div>
      </template>
    </v-calendar>
  </v-sheet>
</template>

<script>
export default {
  name: 'CalendarGrid',
  data: () => ({
    focus: '2024-08-01',
    employees: ['ທ້າວ ກໍໄກ່', 'ນາງ ຂໍໄຂ່', 'ທ້າວ ຄໍຄວາຍ']
  }),
  methods: {
    // ຟັງຊັນສຳລັບຊ່ອນຕົວເລກວັນເລີ່ມຕົ້ນຂອງ v-calendar
    formatDay() {
      return ''; // ສົ່ງຄ່າວ່າງເພື່ອບໍ່ໃຫ້ສະແດງຕົວເລກວັນ
    },
    // ຟັງຊັນສຳລັບຮູບແບບຫົວຕາຕະລາງວັນ ໃຫ້ມີຕົວຢ່ອ 3 ຕົວອັກສອນ (ອາທ, ຈັນ, ...)
    getWeekdayFormat(day) {
      const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      return weekdays[day.weekday];
    },
    // ຟັງຊັນກວດວ່າເປັນວັນທີ 8 ສິງຫາ ຫຼືບໍ່
    isAugustEighth(dateString) {
      return dateString.endsWith('-08-08');
    },
    // ຟັງຊັນກວດວ່າເປັນວັນເຮັດວຽກ (ຈັນ-ສຸກ) ຫຼືບໍ່
    isWeekday(weekdayIndex) {
      return weekdayIndex >= 1 && weekdayIndex <= 5;
    }
  }
}
</script>

<style scoped>
/* ສະໄຕສໍາລັບກອບນອກຂອງປະຕິທິນ */
.calendar-wrapper {
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #e0e0e0;
}

/* ລົບ border ຂອງ v-calendar ຄ່າເລີ່ມຕົ້ນ */
::v-deep .v-calendar-monthly {
  border: none;
}

/* ສະໄຕສໍາລັບຫົວຕາຕະລາງວັນ (ອາທ, ຈັນ, ...) */
::v-deep .v-calendar-weekly__head-weekday {
    border-bottom: 1px solid #e0e0e0;
    border-right: 1px solid #e0e0e0;
    font-size: 0.9em;
    font-weight: 500;
    color: #333;
    padding: 8px 4px;
    text-align: center;
}
::v-deep .v-calendar-weekly__head .v-calendar-weekly__head-weekday:last-child {
  border-right: none;
}

/* ສະໄຕສໍາລັບແຕ່ລະຊ່ອງວັນໃນຕາຕະລາງ */
::v-deep .v-calendar-monthly .v-calendar-day {
  min-height: 125px;
  border-right: 1px solid #e0e0e0;
  border-top: 1px solid #e0e0e0;
  padding: 0;
}

/* ລົບຂອບຂວາຂອງຊ່ອງສຸດທ້າຍໃນແຕ່ລະແຖວ */
::v-deep .v-calendar-monthly .v-calendar-day:nth-child(7n) {
  border-right: none;
}
/* ລົບຂອບເທິງຂອງຊ່ອງໃນແຖວທໍາອິດ */
::v-deep .v-calendar-monthly .v-calendar-day:nth-child(-n+7) {
  border-top: none;
}

/* ສ່ວນຫົວຂອງແຕ່ລະວັນ */
.day-header {
  width: 36px;
  height: 36px;
  margin-top: 4px;
  margin-bottom: 2px;
}

/* ສະໄຕສໍາລັບວັນທີ່ຖືກໄຮໄລທ໌ */
.highlight-day {
  background-color: #f39c12;
  border-radius: 50%;
  color: white;
  font-weight: bold;
}

/* ທໍາໃຫ້ຕົວເລກໃນວົງມີສີຂາວ */
.highlight-day .day-number {
  color: white !important;
}

.day-number {
  font-size: 0.9em;
  font-weight: 500;
}

/* ສະໄຕສໍາລັບ v-select ພາຍໃນ */
.custom-inner-select {
  border-radius: 4px;
}
::v-deep .custom-inner-select .v-input__slot {
  box-shadow: none !important;
  min-height: 32px !important;
}
::v-deep .custom-inner-select .v-select__selection {
  font-size: 0.8em;
  color: rgba(0,0,0,0.7);
}

/* ສະໄຕສໍາລັບ Badge ສີສົ້ມ */
::v-deep .v-badge__badge {
    height: 22px;
    min-width: 22px;
    font-size: 0.8rem;
    padding: 4px;
    border-radius: 50%;
    box-shadow: 0 0 5px rgba(0,0,0,0.2);
}
</style>
