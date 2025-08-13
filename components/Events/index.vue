<template>
  <v-sheet class="calendar-wrapper" elevation="1" rounded="0">
    <!--
      แก้ไขตรงนี้: เพิ่ม show-month-on-first="false"
      เพื่อซ่อนชื่อเดือน (Aug) ที่แสดงในวันแรก
    -->
      <!-- juj -->
    <v-calendar
      ref="calendar"
      v-model="focus"
      type="month"
      locale="en"
      :weekday-format="getWeekdayFormat"
      :day-format="formatDay"
      :show-month-on-first="false"
    >
      <!-- เพิ่มบรรทัดนี้เพื่อซ่อนหัวปฏิทิน -->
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
              placeholder="ເລືอก"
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

    employees: ['ທ້າວ ກໍไກ່', 'ນາງ ຂໍໄຂ່', 'ທ້າວ ຄໍຄວາຍ']

  }),
  methods: {
    // ฟังก์ชันสำหรับซ่อนตัวเลขวันที่ default ของ v-calendar
    formatDay() {
      return ''; // คืนค่าสตริงว่างเพื่อไม่ให้แสดงผล
    },
    // ฟังก์ชันสำหรับจัดรูปแบบหัวตารางวัน ให้เป็นตัวย่อ 3 ตัวอักษร (Sun, Mon,...)
    getWeekdayFormat(day) {
      const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      return weekdays[day.weekday];
    },
    // ฟังก์ชันสำหรับตรวจสอบว่าเป็นวันที่ 8 สิงหาคมหรือไม่
    isAugustEighth(dateString) {
      // v-calendar ส่งค่า date มาในรูปแบบ 'YYYY-MM-DD'
      return dateString.endsWith('-08-08');
    },
    // ฟังก์ชันสำหรับตรวจสอบว่าเป็นวันทำงาน (จันทร์-ศุกร์) หรือไม่
    isWeekday(weekdayIndex) {
      // ใน v-calendar: 0=Sunday, 1=Monday, ..., 6=Saturday
      return weekdayIndex >= 1 && weekdayIndex <= 5;
    }
  }
}
</script>

<style scoped>
/* สไตล์สำหรับกรอบนอกของปฏิทิน */
.calendar-wrapper {
  border-radius: 8px;
  overflow: hidden; /* ป้องกันไม่ให้ content ลูกทะลุกรอบ */
  border: 1px solid #e0e0e0;
}

/* ลบ border ของ v-calendar ที่ติดมาเป็น default */
::v-deep .v-calendar-monthly {
  border: none;
}

/* สไตล์สำหรับหัวตารางวัน (Sun, Mon, Tue, ...) */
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

/* สไตล์สำหรับแต่ละช่องวันในตาราง */
::v-deep .v-calendar-monthly .v-calendar-day {
  min-height: 125px; /* กำหนดความสูงขั้นต่ำเพื่อให้มีพื้นที่พอสำหรับ v-select */
  border-right: 1px solid #e0e0e0;
  border-top: 1px solid #e0e0e0;
  padding: 0;
}

/* ลบเส้นขอบขวาของช่องสุดท้ายในแต่ละแถว */
::v-deep .v-calendar-monthly .v-calendar-day:nth-child(7n) {
  border-right: none;
}
/* ลบเส้นขอบบนของทุกช่องในแถวแรก */
::v-deep .v-calendar-monthly .v-calendar-day:nth-child(-n+7) {
  border-top: none;
}

/* --- โค้ดที่เพิ่มเข้ามา --- */
.day-header {
  width: 36px;
  height: 36px;
  margin-top: 4px; /* ดันลงมาเล็กน้อย */
  margin-bottom: 2px;
}

/* สไตล์สำหรับวันที่เราต้องการไฮไลท์ (วงกลมสีเหลือง) */
.highlight-day {
  background-color: #f39c12; /* สีเหลืองส้ม */
  border-radius: 50%; /* ทำให้เป็นวงกลม */
  color: white; /* ทำให้ตัวเลขข้างในเป็นสีขาวเพื่อให้อ่านง่าย */
  font-weight: bold;
}

/* ทำให้ตัวเลขในวงกลมเป็นสีขาว */
.highlight-day .day-number {
  color: white !important;
}
/* --- จบส่วนที่เพิ่มเข้ามา --- */


.day-number {
  font-size: 0.9em;
  font-weight: 500;
}

/* สไตล์สำหรับ v-select ที่อยู่ด้านใน */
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

/* สไตล์สำหรับ Badge สีส้ม */
::v-deep .v-badge__badge {
    height: 22px;
    min-width: 22px;
    font-size: 0.8rem;
    padding: 4px;
    border-radius: 50%;
    box-shadow: 0 0 5px rgba(0,0,0,0.2);
}

</style>
