<template>
  <v-container class=" md-0">
    <v-sheet rounded="lg" width="100%">
      <!-- Top Bar -->
      <v-row align="center" class="mb-0">
        <v-col cols="12" md="4">
          <v-select v-model="selectedMonth" :items="months" item-text="text" item-value="value" label="ເດືອນປັດຈຸບັນ"
            outlined hide-details dense>
          </v-select>
        </v-col>
        <v-col cols="12" md="4" class="text-center my-4 my-md-0">
          <h2 class="text-h5 text-md-h4 font-weight-light">
            {{ englishMonthName }}
          </h2>
        </v-col>
        <v-col cols="12" md="4" class="text-center text-md-right">
          <v-btn @click="openOtDialog" color="primary" depressed large>
            <v-icon left>mdi-clock-time-four-outline</v-icon>
            ເບິ່ງຈຳນວນຊົ່ວໂມງ
          </v-btn>

          <!-- Dialog -->


        </v-col>
      </v-row>

      <!-- Calendar Wrapper -->
      <div class="calendar-wrapper">
        <div class="calendar-grid-container">
          <!-- Weekday Headers -->
          <div v-for="day in weekdays" :key="day" class="text-center py-2 font-weight-bold text--secondary">
            {{ day }}
          </div>

          <!-- Day Cells -->
          <div v-for="(day, index) in calendarDays" :key="index" class="day-cell"
            :class="{ 'other-month': !day.isCurrentMonth }">
            <!-- Day Header -->
            <div class="d-flex justify-space-between align-center pa-1">
              <!-- Action Buttons Container -->
              <div class="d-flex">
                <!-- [MODIFIED] เพิ่มเงื่อนไขเช็ควันเสาร์-อาทิตย์ (index % 7) -->
                <v-btn v-if="day.isCurrentMonth && index % 7 !== 0 && index % 7 !== 6" icon small
                  @click="openTaskDialog(day)">
                  <v-icon small :color="getTaskForDay(day) ? 'primary' : 'grey'">
                    {{
                      getTaskForDay(day)
                        ? "mdi-note-edit-outline"
                        : "mdi-plus-circle-outline"
                    }}
                  </v-icon>
                </v-btn>

                <!-- [MODIFIED] เพิ่มเงื่อนไขเช็ควันเสาร์-อาทิตย์ (index % 7) -->
                <v-btn v-if="
                  day.isCurrentMonth &&
                  getTaskForDay(day) &&
                  index % 7 !== 0 &&
                  index % 7 !== 6
                " icon small @click="openViewDialog(day)">
                  <v-icon small color="info">mdi-eye-outline</v-icon>
                </v-btn>
              </div>

              <v-avatar v-if="day.isToday" color="orange" size="28">
                <span class="white--text font-weight-bold">{{ day.date }}</span>
              </v-avatar>
              <span v-else class="pa-1 text--secondary">{{ day.date }}</span>
            </div>

            <!-- Employee Assignment Slots (โค้ดส่วนนี้ถูกต้องอยู่แล้ว) -->
            <div v-if="day.isCurrentMonth && index % 7 !== 0 && index % 7 !== 6" class="pa-2">
              <div class="assignment-slot mb-2" :class="{ assigned: getAssignmentsForDay(day)[0] }"
                @click="openEditDialog(day, 0)">
                <span>{{ getAssignmentDisplayName(getAssignmentsForDay(day)[0]) || "ເລືອກ" }}</span>
                <v-icon small>{{
                  getAssignmentsForDay(day)[0] ? "mdi-pencil" : "mdi-menu-down"
                }}</v-icon>
              </div>
              <div class="assignment-slot" :class="{ assigned: getAssignmentsForDay(day)[1] }"
                @click="openEditDialog(day, 1)">
                <span>{{ getAssignmentDisplayName(getAssignmentsForDay(day)[1]) || "ເລືອກ" }}</span>
                <v-icon small>{{
                  getAssignmentsForDay(day)[1] ? "mdi-pencil" : "mdi-menu-down"
                }}</v-icon>
              </div>
            </div>
          </div>
        </div>
      </div>
    </v-sheet>

    <AssignmentEditDialog v-model="editDialog.show" :employees="userList" :initial-employee="currentEditingAssignment"
      @save="handleAssignmentSave" />

    <AddReportDialog v-model="taskDialog.show" :day="taskDialog.day" :initial-log-data="currentEditingLogData"
      @save="handleTaskSave" />

    <ViewReportDialog
      v-model="viewDialog.show"
      :log-data="viewDialog.logData"
      :ot-records="viewDialog.otRecords"
      :date-range-text="viewDialog.dateRangeText"
    />
    <ViewOtTime v-model="viewOtTimeDialog" :ot-data="otData" />

  </v-container>
</template>

<script>
// 1. [MODIFIED] Import components ทั้ง 3 ตัว
import AddReportDialog from "~/components/OtManagement/AddReportDialog.vue";
import AssignmentEditDialog from "~/components/OtManagement/AssignmentEditDialog.vue";
import ViewReportDialog from "~/components/OtManagement/ViewReportDialog.vue"; // <-- เพิ่มตรงนี้
import ViewOtTime from "./ViewOtTime.vue";
import { mapState, mapActions } from "vuex";

export default {
  // Register component
  components: {
    AddReportDialog,
    AssignmentEditDialog,
    ViewReportDialog,
    ViewOtTime // <-- เพิ่มตรงนี้
  },
  async mounted() {
    this.loadSelectionFromStorage();
    // Ensure dropdown users are available for proper IDs
    try {
      if (!this.userList || this.userList.length === 0) {
        await this.$store.dispatch('manage_ot/getDropdownUser');
      }
    } catch (e) {
      // ignore for now
    }
    this.loadAssignmentsFromStorage();
    this.loadTasksFromStorage();
  },
  watch: {
    selectedMonth() {
      this.saveSelectionToStorage();
    },
    currentYear() {
      this.saveSelectionToStorage();
    },
    assignments: {
      handler() {
        this.saveAssignmentsToStorage();
      },
      deep: true,
    },
    tasks: {
      handler() {
        this.saveTasksToStorage();
      },
      deep: true,
    },
  },
  data() {
    const today = new Date();
    return {
      selectedMonth: today.getMonth(),
      currentYear: today.getFullYear(),
      viewOtTimeDialog: false,
      otData: [
        { name: "ເພັດສີມູ", start: "18:00", end: "21:00", hours: 3 },
        { name: "ລິຕ້າ", start: "18:00", end: "21:00", hours: 6 },
        { name: "Meena", start: "18:00", end: "21:00", hours: 3 },
        { name: "ທະມູນທອງ", start: "18:00", end: "21:00", hours: 9 },
        { name: "ສີສີມພອນ", start: "18:00", end: "21:00", hours: 9 },
        { name: "ສອນສັກສີດ", start: "18:00", end: "21:00", hours: 9 },
        { name: "ຫັດໃຈ", start: "18:00", end: "21:00", hours: 9 },
      ],
      today: {
        date: today.getDate(),
        month: today.getMonth(),
        year: today.getFullYear(),
      },
      months: [
        { text: "ມັງກອນ", value: 0 },
        { text: "ກຸມພາ", value: 1 },
        { text: "ມີນາ", value: 2 },
        { text: "ເມສາ", value: 3 },
        { text: "ພຶດສະພາ", value: 4 },
        { text: "ມິຖຸນາ", value: 5 },
        { text: "ກໍລະກົດ", value: 6 },
        { text: "ສິງຫາ", value: 7 },
        { text: "ກັນຍາ", value: 8 },
        { text: "ຕຸລາ", value: 9 },
        { text: "ພະຈິກ", value: 10 },
        { text: "ທັນວາ", value: 11 },
      ],
      weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      employees: ["phet", "Noy", "Kee", "Tukky", "Pepsi", "Far", "Meena"],
      assignments: {
        "2024-8-28": ["Tukky", "Phet"],
        "2024-8-8": ["Phet", null],
      },
      // 2. [MODIFIED] อัปเดตข้อมูล tasks ให้เหมือนในรูป
      tasks: {
        "2024-8-1": {
          logType: "ຫວ່າງ 6 ໂມງ",
          notes: {
            BCEL: "ຂີ່ລົດໄປໃຊ້ເງິນ 10 ລ້ານກີບ, ຄືນເງິນ 5 ລ້ານກີບ, ຖອນເງິນບໍ່ໄດ້",
            LDB: "ຂີ່ລົດໄປໃຊ້ເງິນ 10 ລ້ານກີບ",
            JDB: "ຂີ່ລົດໄປໃຊ້ເງິນ 10 ລ້ານກີບ, ຄືນເງິນ 5 ລ້ານກີບ",
            STB: "ຂີ່ລົດໄປໃຊ້ເງິນ 10 ລ້ານກີບ"
          },
          creator: "johny",
          createdAt: "2023-06-19T22:20:24Z" // ใช้ Format ISO Standard
        },
      },

      editDialog: {
        show: false,
        day: null,
        slotIndex: -1,
      },
      taskDialog: {
        show: false,
        day: null,
      },
      // 3. [ADDED] เพิ่ม state สำหรับ View Dialog
      viewDialog: {
        show: false,
        logData: null,
        otRecords: [],
        dateRangeText: ''
      }
    };
  },
  computed: {
    ...mapState("manage_ot", ["userList"]),
    englishMonthName() {
      const date = new Date(this.currentYear, this.selectedMonth);
      return date.toLocaleString("en-US", { month: "long", year: "numeric" });
    },
    calendarDays() {
      // โค้ดส่วนนี้เหมือนเดิม ไม่ต้องแก้ไข
      const year = this.currentYear;
      const month = this.selectedMonth;
      const firstDayOfMonth = new Date(year, month, 1);
      const lastDayOfMonth = new Date(year, month + 1, 0);
      const days = [];
      for (let i = firstDayOfMonth.getDay(); i > 0; i--) {
        days.push({
          date: new Date(year, month, 0).getDate() - i + 1,
          isCurrentMonth: false,
        });
      }
      for (let i = 1; i <= lastDayOfMonth.getDate(); i++) {
        const isToday =
          i === this.today.date &&
          month === this.today.month &&
          year === this.today.year;
        days.push({ date: i, month, year, isCurrentMonth: true, isToday });
      }
      const totalCells = Math.ceil(days.length / 7) * 7;
      let nextMonthDay = 1;
      while (days.length < totalCells) {
        days.push({ date: nextMonthDay++, isCurrentMonth: false });
      }
      return days;
    },
    currentEditingAssignment() {
      if (!this.editDialog.day) return null;
      const key = this.getDayKey(this.editDialog.day);
      const dayAssignments = this.assignments[key] || [null, null];
      return dayAssignments[this.editDialog.slotIndex];
    },
    currentEditingLogData() {
      if (!this.taskDialog.day) return {};
      const key = this.getDayKey(this.taskDialog.day);
      return this.tasks[key] || {};
    },
  },
  methods: {
    saveSelectionToStorage() {
      try {
        const key = 'ot_calendar_selection_v1';
        const payload = { month: this.selectedMonth, year: this.currentYear };
        localStorage.setItem(key, JSON.stringify(payload));
      } catch (e) {
        // ignore storage errors
      }
    },
    loadSelectionFromStorage() {
      try {
        const key = 'ot_calendar_selection_v1';
        const raw = localStorage.getItem(key);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (typeof parsed?.month === 'number') this.selectedMonth = parsed.month;
        if (typeof parsed?.year === 'number') this.currentYear = parsed.year;
      } catch (e) {
        // ignore parse errors
      }
    },
    saveAssignmentsToStorage() {
      try {
        const key = 'ot_assignments_v1';
        localStorage.setItem(key, JSON.stringify(this.assignments));
      } catch (e) {
        // ignore storage errors
      }
    },
    loadAssignmentsFromStorage() {
      try {
        const key = 'ot_assignments_v1';
        const raw = localStorage.getItem(key);
        if (!raw) return;
        const parsed = JSON.parse(raw) || {};
        // Replace reactively
        Object.keys(parsed).forEach((k) => {
          this.$set(this.assignments, k, parsed[k]);
        });
      } catch (e) {
        // ignore parse errors
      }
    },
    saveTasksToStorage() {
      try {
        const key = 'ot_tasks_v1';
        localStorage.setItem(key, JSON.stringify(this.tasks));
      } catch (e) {
        // ignore storage errors
      }
    },
    loadTasksFromStorage() {
      try {
        const key = 'ot_tasks_v1';
        const raw = localStorage.getItem(key);
        if (!raw) return;
        const parsed = JSON.parse(raw) || {};
        Object.keys(parsed).forEach((k) => {
          this.$set(this.tasks, k, parsed[k]);
        });
      } catch (e) {
        // ignore parse errors
      }
    },
    getFirstName(name) {
      if (!name || typeof name !== 'string') return '';
      return name.split(/\s+/)[0];

    },
    getAssignmentDisplayName(assignment) {
      if (!assignment) return '';
      if (typeof assignment === 'string') return this.getFirstName(assignment);
      if (typeof assignment === 'object') {
        const raw = assignment.name || assignment.full_name || assignment.first_name;
        return this.getFirstName(raw);
      }
      return '';
    },
    openOtDialog() {
      this.otData = this.computeMonthlyOtRows();
      this.viewOtTimeDialog = true;
    },
    computeMonthlyOtRows() {
      const month = this.selectedMonth;
      const year = this.currentYear;
      const startDate = new Date(year, month, 1);
      const endDate = new Date(year, month + 1, 0);

      const employeeToHours = {};
      const employeeToTimeLabel = {};

      for (let day = 1; day <= endDate.getDate(); day++) {
        const key = `${year}-${month + 1}-${day}`;
        const assignmentsForDay = this.assignments[key] || [];

        // Example rule: each assignment earns 3 hours, time window 18:00-21:00
        const hoursForAssignment = 3;
        const timeLabel = "18:00 - 21:00";

        assignmentsForDay.forEach((assignment) => {
          if (!assignment) return;
          const display = this.getAssignmentDisplayName(assignment);
          if (!display) return;
          employeeToHours[display] = (employeeToHours[display] || 0) + hoursForAssignment;
          employeeToTimeLabel[display] = timeLabel; // same for all rows here
        });
      }

      return Object.keys(employeeToHours).map((name) => ({
        name,
        time: employeeToTimeLabel[name],
        hours: employeeToHours[name],
      }));
    },
    handleViewOtTime(otHours) {
      console.log('OT Hours:', otHours);
    },
    getDayKey(day) {
      if (!day || !day.isCurrentMonth) return null;
      return `${day.year}-${day.month + 1}-${day.date}`;
    },
    getAssignmentsForDay(day) {
      const key = this.getDayKey(day);
      return this.assignments[key] || [null, null];
    },
    openEditDialog(day, slotIndex) {
      this.editDialog = {
        show: true,
        day: day,
        slotIndex: slotIndex,
      };
    },
    handleAssignmentSave(selectedEmployee) {
      const { day, slotIndex } = this.editDialog;
      if (!day) return;
      const key = this.getDayKey(day);
      if (!this.assignments[key]) {
        this.$set(this.assignments, key, [null, null]);
      }
      // Accept both string/object payloads; normalize to an object with id/name if available
      let normalized = selectedEmployee;
      if (selectedEmployee && typeof selectedEmployee === 'object') {
        normalized = {
          id: selectedEmployee.id || selectedEmployee,
          name: selectedEmployee.name || selectedEmployee.full_name || selectedEmployee.first_name || '',
        };
      }
      this.$set(this.assignments[key], slotIndex, normalized);
      this.saveAssignmentsToStorage();
      // Persist to backend
      this.persistAssignmentToBackend(day, normalized);
    },
    async persistAssignmentToBackend(day, employee) {
      try {
        if (!employee || !employee.id) return;
        const ot_date = `${day.year}-${String(day.month + 1).padStart(2, '0')}-${String(day.date).padStart(2, '0')}`;
        const window = await this.fetchOtTimeWindowForDate(ot_date);
        const payload = {
          employee_id: employee.id,
          start_time: window.start,
          end_time: window.end,
          ot_date,
          ot_type_id: 1,
        };
        await this.$store.dispatch('manage_ot/addEmployeeOt', payload);
      } catch (e) {
        // Optionally surface a toast/snackbar here
        console.error('Failed to persist OT assignment', e);
      }
    },
    async fetchOtTimeWindowForDate(isoDate) {
      try {
        const res = await this.$store.dispatch('manage_ot/viewReportOT', {
          ot_date: isoDate,
          ot_date_end: isoDate,
        });
        const rows = res?.message ?? [];
        let earliest = null;
        let latest = null;
        rows.forEach((r) => {
          const range = r['ເວລາເລີ່ມແລະສິ້ນສຸດ'] || r.timeRange || '';
          if (typeof range !== 'string') return;
          const parts = range.split('-').map((s) => s && String(s).trim());
          if (parts.length !== 2) return;
          const s = (parts[0] || '').slice(0,5);
          const e = (parts[1] || '').slice(0,5);
          if (/^\d{2}:\d{2}$/.test(s)) {
            if (!earliest || s < earliest) earliest = s;
          }
          if (/^\d{2}:\d{2}$/.test(e)) {
            if (!latest || e > latest) latest = e;
          }
        });
        return { start: earliest || '18:00', end: latest || '21:00' };
      } catch (e) {
        return { start: '18:00', end: '21:00' };
      }
    },
    getTaskForDay(day) {
      const key = this.getDayKey(day);
      const logData = this.tasks[key];
      return logData && Object.keys(logData).length > 0 ? logData : null;
    },
    openTaskDialog(day) {
      this.taskDialog.day = day;
      this.taskDialog.show = true;
    },
    handleTaskSave(payload) {
      // โค้ดส่วนนี้เหมือนเดิม, แต่ควรปรับปรุง AddReportDialog ให้ส่ง creator และ createdAt มาด้วย
      // สำหรับตอนนี้จะทำงานกับ notes และ logType ไปก่อน
      const { day, logData } = payload;
      if (!day) return;
      const key = this.getDayKey(day);
      const hasData = logData.logType || Object.values(logData.notes).some(
        (note) => note && note.trim() !== ""
      );

      if (hasData) {
        // ในสถานการณ์จริง ควรจะเพิ่ม/อัปเดต creator และ createdAt ตรงนี้
        const existingData = this.tasks[key] || {};
        const newData = {
          ...existingData,
          ...logData,
          creator: existingData.creator || 'currentUser', // ตัวอย่าง
          createdAt: existingData.createdAt || new Date().toISOString(),
        }
        this.$set(this.tasks, key, newData);
      } else {
        this.$delete(this.tasks, key);
      }
      this.saveTasksToStorage();
    },

    // 4. [ADDED] สร้าง Method สำหรับเปิด View Dialog
    async openViewDialog(day) {
      // Local notes (if any)
      const logData = this.getTaskForDay(day);
      this.viewDialog.logData = logData || null;

      // Backend OT data for the given day (use same date as both start and end)
      const yyyy = String(day.year);
      const mm = String(day.month + 1).padStart(2, '0');
      const dd = String(day.date).padStart(2, '0');
      const theDate = `${yyyy}-${mm}-${dd}`;
      this.viewDialog.dateRangeText = theDate;

      try {
        const res = await this.$store.dispatch('manage_ot/viewReportOT', {
          ot_date: theDate,
          ot_date_end: theDate,
        });
        // API returns { success, message }, message is rows array
        const rows = res?.message ?? [];
        this.viewDialog.otRecords = Array.isArray(rows) ? rows : [];
      } catch (e) {
        this.viewDialog.otRecords = [];
        // optional: show toast
      }

      this.viewDialog.show = true;
    },
  },
};
</script>

<style scoped>
/* Style ของคุณถูกต้องแล้ว, ไม่ต้องแก้ไข */
.calendar-wrapper {
  width: 100%;
  overflow-x: auto;
  max-height: 70vh;
}

.calendar-grid-container {
  display: grid;
  grid-template-columns: repeat(7, minmax(100px, 1fr));
  border: 1px solid #e0e0e0;
  min-width: 700px;
}

.day-cell {
  border-right: 1px solid #e0e0e0;
  border-bottom: 1px solid #e0e0e0;
  min-height: 100px;
}

.day-cell:nth-child(7n) {
  border-right: none;
}

.day-cell:nth-last-child(-n + 7) {
  border-bottom: none;
}

.other-month {
  background-color: #fafafa;
}

.assignment-slot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 2px 10px;
  border-radius: 4px;
  border: 1px solid #e0e0e0;
  cursor: pointer;
  background-color: #f7f7f7;
}

.assignment-slot.assigned {
  background-color: #ff9800;
  color: #000000;
  font-weight: 500;
}
</style>
