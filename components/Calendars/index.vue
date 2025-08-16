<template>
  <!-- Just remove fill-height from here -->
  <v-container fluid class="pa-2 pa-md-4 blue lighten-5">
    <v-sheet class="pa-2 pa-md-4" rounded="lg" width="100%">
      <!-- Top Bar - Updated for responsiveness -->
      <v-row align="center" class="mb-4">
        <v-col cols="12" md="4">
          <v-select
            v-model="selectedMonth"
            :items="months"
            item-text="text"
            item-value="value"
            outlined
            hide-details
            dense
            @change="updateView"
          >
            <template v-slot:selection="{ item }">
              <span class="black--text">ເດືອນປັດຈຸບັນ : {{ item.text }}</span>
            </template>
          </v-select>
        </v-col>
        <v-col cols="12" md="4" class="text-center my-4 my-md-0">
          <h2 class="text-h5 text-md-h4 font-weight-light">{{ englishMonthName }}</h2>
        </v-col>
        <v-col cols="12" md="4" class="text-center text-md-right">
          <v-btn color="primary" depressed large>
            <v-icon left>mdi-clock-time-four-outline</v-icon>
            ເບິ່ງຈຳນວນຊົ່ວໂມງ
          </v-btn>
        </v-col>
      </v-row>

      <!-- Calendar Wrapper for horizontal scrolling on small screens -->
      <div class="calendar-wrapper">
        <!-- Calendar Grid -->
        <div class="calendar-grid-container">
          <!-- Weekday Headers -->
          <div v-for="day in weekdays" :key="day" class="text-center py-2 font-weight-bold text--secondary">
            {{ day }}
          </div>

          <!-- Day Cells -->
          <div
            v-for="(day, index) in calendarDays"
            :key="index"
            class="day-cell"
            :class="{ 'other-month': !day.isCurrentMonth }"
          >
            <div class="d-flex justify-end pa-1">
              <v-avatar v-if="day.isToday" color="#FF9800" size="28">
                <span class="white--text font-weight-bold">{{ day.date }}</span>
              </v-avatar>
              <span v-else class="pa-1 text--secondary">{{ day.date }}</span>
            </div>

            <!-- Employee Assignment Slots -->
            <div v-if="day.isCurrentMonth && (index % 7 !== 0 && index % 7 !== 6)" class="pa-2">
              <!-- Slot 1 -->
              <div
                class="assignment-slot mb-2"
                :class="{ 'assigned': getAssignmentsForDay(day)[0] }"
                @click="openEditDialog(day, 0)"
              >
                <span v-if="getAssignmentsForDay(day)[0]">{{ getAssignmentsForDay(day)[0] }}</span>
                <span v-else class="placeholder-text">ເລືອກ</span>
                <v-icon small v-if="getAssignmentsForDay(day)[0]">mdi-pencil</v-icon>
                <v-icon small v-else>mdi-menu-down</v-icon>
              </div>

              <!-- Slot 2 -->
              <div
                class="assignment-slot"
                :class="{ 'assigned': getAssignmentsForDay(day)[1] }"
                @click="openEditDialog(day, 1)"
              >
                <span v-if="getAssignmentsForDay(day)[1]">{{ getAssignmentsForDay(day)[1] }}</span>
                <span v-else class="placeholder-text">ເລືອກ</span>
                <v-icon small v-if="getAssignmentsForDay(day)[1]">mdi-pencil</v-icon>
                <v-icon small v-else>mdi-menu-down</v-icon>
              </div>
            </div>
          </div>
        </div>
      </div>
    </v-sheet>

    <!-- Edit Assignment Dialog -->
    <v-dialog v-model="editDialog" max-width="350px">
      <v-card>
        <v-card-title class="text-h6">
          ເລືອກພະນັກງານ
        </v-card-title>
        <v-card-text class="pt-4">
          <v-radio-group v-model="tempSelectedEmployee" column>
            <v-radio
              v-for="employee in employees"
              :key="employee"
              :label="employee"
              :value="employee"
            ></v-radio>
          </v-radio-group>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn text @click="closeDialog">
            ຍົກເລີກ
          </v-btn>
          <v-btn color="primary" depressed @click="saveAssignment">
            ບັນທຶກ
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script>
export default {
  data: () => {
    const today = new Date();
    // To match the image, let's set the view to August
    const viewDate = new Date(today.getFullYear(), 7, 1);

    return {
      selectedMonth: viewDate.getMonth(), // August
      currentYear: viewDate.getFullYear(),
      today: {
        date: today.getDate(),
        month: today.getMonth(),
        year: today.getFullYear(),
      },
      months: [
        { text: 'ມັງກອນ', value: 0 },
        { text: 'ກຸມພາ', value: 1 },
        { text: 'ມີນາ', value: 2 },
        { text: 'ເມສາ', value: 3 },
        { text: 'ພຶດສະພາ', value: 4 },
        { text: 'ມິຖຸນາ', value: 5 },
        { text: 'ກໍລະກົດ', value: 6 },
        { text: 'ສິງຫາ', value: 7 },
        { text: 'ກັນຍາ', value: 8 },
        { text: 'ຕຸລາ', value: 9 },
        { text: 'ພະຈິກ', value: 10 },
        { text: 'ທັນວາ', value: 11 },
      ],
      weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      employees: ['phet', 'Noy', 'Kee', 'Tukky', 'Pepsi', 'Far', 'Meena'],

      // Store assignments: key is 'YYYY-M-D', value is an array of [employee1, employee2]
      assignments: {
        '2024-8-28': ['Tukky', 'Phet'],
        '2024-8-8': ['Phet', null],
      },

      // Dialog state
      editDialog: false,
      editingDay: null,
      editingSlotIndex: -1,
      tempSelectedEmployee: null,
    };
  },
  computed: {
    englishMonthName() {
      const date = new Date(this.currentYear, this.selectedMonth);
      return date.toLocaleString('en-US', { month: 'long' });
    },
    calendarDays() {
      const year = this.currentYear;
      const month = this.selectedMonth;

      const firstDayOfMonth = new Date(year, month, 1);
      const lastDayOfMonth = new Date(year, month + 1, 0);

      const daysInMonth = lastDayOfMonth.getDate();
      const startDayOfWeek = firstDayOfMonth.getDay();

      const lastDayOfPrevMonth = new Date(year, month, 0).getDate();

      const days = [];

      for (let i = startDayOfWeek; i > 0; i--) {
        days.push({
          date: lastDayOfPrevMonth - i + 1,
          isCurrentMonth: false,
        });
      }

      for (let i = 1; i <= daysInMonth; i++) {
        const fullDate = new Date(year, month, i);
        const isToday =
          i === this.today.date &&
          month === this.today.month &&
          year === this.today.year;

        days.push({
          date: i,
          month: month,
          year: year,
          isCurrentMonth: true,
          isToday: isToday,
        });
      }

      const totalCells = Math.ceil(days.length / 7) * 7;
      let nextMonthDay = 1;
      while (days.length < totalCells) {
         days.push({
          date: nextMonthDay++,
          isCurrentMonth: false,
        });
      }

      return days;
    }
  },
  methods: {
    updateView() {
      this.$forceUpdate();
    },

    // Create a consistent key for the assignments object
    getDayKey(day) {
      if (!day || !day.isCurrentMonth) return null;
      return `${day.year}-${day.month + 1}-${day.date}`;
    },

    getAssignmentsForDay(day) {
      const key = this.getDayKey(day);
      return this.assignments[key] || [null, null];
    },

    openEditDialog(day, slotIndex) {
      this.editingDay = day;
      this.editingSlotIndex = slotIndex;
      const currentAssignments = this.getAssignmentsForDay(day);
      this.tempSelectedEmployee = currentAssignments[slotIndex];
      this.editDialog = true;
    },

    saveAssignment() {
      if (!this.editingDay) return;
      const key = this.getDayKey(this.editingDay);

      // Make sure the day exists in assignments
      if (!this.assignments[key]) {
        // Use Vue.set or this.$set to ensure reactivity
        this.$set(this.assignments, key, [null, null]);
      }

      this.assignments[key][this.editingSlotIndex] = this.tempSelectedEmployee;
      this.closeDialog();
    },

    closeDialog() {
      this.editDialog = false;
      this.editingDay = null;
      this.editingSlotIndex = -1;
      this.tempSelectedEmployee = null;
    }
  }
};
</script>

<style scoped>
.calendar-wrapper {
  width: 100%;
  overflow-x: auto;
  overflow-y: auto;
  max-height: 80vh;
}

.calendar-grid-container {
  display: grid;
  grid-template-columns: repeat(7, minmax(120px, 1fr)); /* Increased min-width for better spacing */
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  overflow: hidden;
  width: 100%;
}

.day-cell {
  border-right: 1px solid #e0e0e0;
  border-bottom: 1px solid #e0e0e0;
  min-height: 140px;
}

.day-cell:nth-child(7n) {
  border-right: none;
}
.day-cell:nth-last-child(-n+7) {
  border-bottom: none;
}
.other-month {
  background-color: #FAFAFA;
}

/* New styles for assignment slots */
.assignment-slot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 12px;
  border-radius: 4px;
  border: 1px solid #e0e0e0;
  cursor: pointer;
  background-color: #F5F5F5;
  transition: background-color 0.2s;
}

.assignment-slot:hover {
  background-color: #eeeeee;
}

.assignment-slot.assigned {
  background-color: #FF9800; /* Orange color from image */
  color: #000000;
  border-color: #FF9800;
  font-weight: 500;
}

.assignment-slot .placeholder-text {
  color: #757575;
}

@media (max-width: 960px) {
  .calendar-grid-container {
    min-width: 800px;
  }
}
</style>
