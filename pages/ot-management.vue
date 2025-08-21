<template>
  <div class="ot-management-page mt-4">
    <v-container fluid>
      <v-card class="calendar-card">
        <Calendars />
      </v-card>

      <!-- ถ้ามี Dialog อื่นๆ ก็สามารถวางตรงนี้ได้ -->
      <!-- <OtSummaryDialog v-model="isOtModalVisible" /> -->
    </v-container>
  </div>
</template>

<script>
import Calendars from '~/components/OtManagement/Calendars.vue';
// import OtSummaryDialog from '~/components/OtSummaryDialog/index.vue';

export default {
  name: 'OtManagementPage',
  components: {
    Calendars,
    // OtSummaryDialog,
  },
  data() {
    return {
      // isOtModalVisible: false,
    };
  },
}
</script>

<style scoped>
.ot-management-page {
  background-color: #f5f7fa;
  min-height: 100vh;
  padding-top: 24px;
  padding-bottom: 24px;
}
.calendar-card {
  border-radius: 12px !important;
  overflow: hidden;
  border: 1px solid #e0e0e0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05) !important;
}
</style>
