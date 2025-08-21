<!-- components/ReportsHeader/index.vue -->
<template>
  <div>
    <div class="reports-header-container pa-3">
      <v-row align="center">
        <!-- Start Date Picker -->
        <v-col cols="12" md="auto">
          <div class="date-picker-wrapper">
            <label class="date-label">ເລືອກວັນທີ</label>
            <v-menu
              v-model="startDateMenu"
              :close-on-content-click="false"
              transition="scale-transition"
              offset-y
              min-width="auto"
            >
              <template v-slot:activator="{ on, attrs }">
                <v-text-field
                  :value="formatDate(startDate)"
                  readonly
                  solo
                  flat
                  hide-details
                  v-bind="attrs"
                  v-on="on"
                  class="date-input"
                >
                  <template v-slot:append>
                    <v-icon color="#0A5182">mdi-calendar</v-icon>
                  </template>
                </v-text-field>
              </template>
              <v-date-picker
                v-model="startDate"
                no-title
                @input="startDateMenu = false"
              ></v-date-picker>
            </v-menu>
          </div>
        </v-col>

        <!-- End Date Picker -->
        <v-col cols="12" md="auto" class="mt-4 mt-md-0 ml-md-4">
          <div class="date-picker-wrapper">
            <label class="date-label">ຫາວັນທີ</label>
            <v-menu
              v-model="endDateMenu"
              :close-on-content-click="false"
              transition="scale-transition"
              offset-y
              min-width="auto"
            >
              <template v-slot:activator="{ on, attrs }">
                <v-text-field
                  :value="formatDate(endDate)"
                  readonly
                  solo
                  flat
                  hide-details
                  v-bind="attrs"
                  v-on="on"
                  class="date-input"
                >
                  <template v-slot:append>
                    <v-icon color="#0A5182">mdi-calendar</v-icon>
                  </template>
                </v-text-field>
              </template>
              <v-date-picker
                v-model="endDate"
                no-title
                @input="endDateMenu = false"
              ></v-date-picker>
            </v-menu>
          </div>
        </v-col>

        <v-spacer class="d-none d-md-block"></v-spacer>

        <!-- Print Button -->
        <v-col cols="12" md="auto" class="mt-4 mt-md-0">
          <v-btn
            color="#0A5182"
            dark
            depressed
            height="48"
            class="print-btn"
            block
            @click="$emit('print-clicked')"
          >
            <v-icon left>mdi-printer</v-icon>
            Print
          </v-btn>
        </v-col>
      </v-row>
    </div>
  </div>
</template>

<script>
export default {
  data: () => ({
    startDate: '2025-07-25',
    startDateMenu: false,
    endDate: '2025-08-13',
    endDateMenu: false,
  }),
  watch: {
    startDate() {
      this.emitDateRange();
    },
    endDate() {
      this.emitDateRange();
    },
  },
  methods: {
    formatDate(date) {
      if (!date) return null;
      const [year, month, day] = date.split('-');
      return `${day}/${month}/${year}`;
    },
    emitDateRange() {
      this.$emit('date-range-changed', {
        start: this.startDate,
        end: this.endDate,
      });
    },
  },
};
</script>

<style scoped>
.reports-header-container {
  background-color: #ffffff;
  border-radius: 12px;
}
.date-picker-wrapper {
  display: flex;
  flex-direction: column;
}
.date-label {
  font-size: 14px;
  color: #4a5568;
  margin-bottom: 6px;
  text-align: left;
}
::v-deep .date-input.v-text-field--solo .v-input__control {
  min-height: 48px !important;
}
::v-deep .date-input .v-input__slot {
  border: 1px solid #e2e8f0;
  border-radius: 8px !important;
  box-shadow: none !important;
  background-color: #fff !important;
  padding: 0 12px !important;
}
.print-btn {
  border-radius: 8px;
  font-weight: bold;
  text-transform: none;
  font-size: 16px;
  width: 120px;
}

@media (min-width: 960px) {
  .print-btn {
    width: 120px;
  }
  .v-btn--block {
    display: inline-flex !important;
    width: auto !important;
  }
}
</style>
