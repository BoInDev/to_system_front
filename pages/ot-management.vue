<!-- pages/OtManagementPage.vue -->
<template>
  <!-- 1. Page Wrapper: ใช้สำหรับกำหนดพื้นหลังและให้แน่ใจว่าเต็มความสูง -->
  <div class="ot-management-page">
    <!-- 2. Main Container: ใช้ v-container เพื่อจัดการ layout ให้ responsive และจัดกึ่งกลางอัตโนมัติ -->
    <v-container>
      <!-- Header Component -->
      <CalendarHeader @show-summary="isOtModalVisible = true" />

      <!-- Calendar Grid Component, wrapped in a card with consistent margin -->
      <v-card class="calendar-card mt-6">
        <Events />
      </v-card>

      <!-- OT Summary Modal Component -->
      <OtSummaryDialog v-model="isOtModalVisible" />
    </v-container>
  </div>
</template>

<script>
// Import all the necessary components (ใช้ path ที่สั้นลง)
import Events from '~/components/Events/index.vue';
import CalendarHeader from '~/components/CalendarHeader/index.vue';
import OtSummaryDialog from '~/components/OtSummaryDialog/index.vue';

export default {
  name: 'OtManagementPage',
  components: {
    Events,
    CalendarHeader,
    OtSummaryDialog,
  },
  data() {
    return {
      // This data property controls whether the modal is open or closed
      isOtModalVisible: false,
    };
  },
}
</script>

<style scoped>
/* Class สำหรับ wrapper หลักของหน้า */
.ot-management-page {
  background-color: #f5f7fa; /* สีพื้นหลังที่สวยงาม */
  min-height: 100vh;         /* ความสูงเต็มหน้าจอ */
  padding-top: 60px;         /* เพิ่มระยะห่างด้านบนเล็กน้อย */
  padding-bottom: 24px;      /* เพิ่มระยะห่างด้านล่าง */
}

.calendar-card {
  border-radius: 12px !important;
  overflow: hidden;
  border: 1px solid #e0e0e0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05) !important; /* เพิ่มเงาเล็กน้อยเพื่อมิติ */
}
</style>
