<!-- pages/employee/employee_list.vue -->
<template>
  <div class="pa-4">
    <!-- ส่วนหัว: ค้นหา และ ปุ่มเพิ่มพนักงาน -->
    <v-row align="center" class="mb-0 mt-6">
      <v-col cols="12" sm="6" md="5">
        <SearchField @search="handleSearch" />
      </v-col>
      <v-spacer></v-spacer>
      <v-col cols="auto">
        <v-btn
          color="#0A5182"
          @click="openAddEmployeeDialog"
          large
          class="rounded-lg"
          dark
        >
          <v-icon left>mdi-account-multiple-plus-outline</v-icon>
          <span>ເພີ່ມພະນັກງານ</span>
        </v-btn>
      </v-col>
    </v-row>

    <!-- แสดงตารางพนักงาน -->
    <v-card class="mt-2">
      <!-- เพิ่ม ref="employeeTable" เพื่อให้สามารถเรียกใช้ method จากข้างนอกได้ -->
      <EmployeeTable ref="employeeTable" />
    </v-card>

    <!-- ฟอร์มสำหรับเพิ่มพนักงาน (จะแสดงเป็น Dialog) -->
    <!-- ใช้ v-model เพื่อควบคุมการเปิด/ปิด -->
    <!-- ใช้ @user-saved เพื่อรอรับสัญญาณเมื่อบันทึกสำเร็จ -->
    <AddEmployeeForm
      v-model="addDialog"
      @user-saved="onEmployeeAdded"
    />
  </div>
</template>

<script>
import SearchField from '~/components/Search/index.vue'
import AddEmployeeForm from '~/components/Employee/AddEmployeeForm.vue'
import EmployeeTable from '~/components/Employee/Table.vue' // เปลี่ยนชื่อจาก Table เป็น EmployeeTable เพื่อความชัดเจน

export default {
  name: 'EmployeeListPage',
  components: {
    SearchField,
    AddEmployeeForm,
    EmployeeTable,
  },
  data() {
    return {
      // ตัวแปรสำหรับควบคุมการเปิด-ปิด Dialog เพิ่มพนักงาน
      addDialog: false,
    }
  },
  methods: {
    // Method สำหรับรับค่าจากการค้นหา (ยังไม่ได้ implement)
    handleSearch(query) {
      console.log('Searching for:', query)
      // คุณสามารถส่งค่า query นี้ไปให้ EmployeeTable เพื่อกรองข้อมูลได้ในอนาคต
      // เช่น this.$refs.employeeTable.filterData(query);
    },

    // Method สำหรับเปิด Dialog เพิ่มพนักงาน
    openAddEmployeeDialog() {
      this.addDialog = true
    },

    // Method ที่จะถูกเรียกเมื่อฟอร์มบันทึกข้อมูลพนักงานสำเร็จ
    onEmployeeAdded() {
      console.log('Employee added successfully, refreshing table...')
      // สั่งให้ตารางโหลดข้อมูลใหม่
      this.$refs.employeeTable.$fetch()
    },
  },
}
</script>

<style lang="scss" scoped>
.v-card {
  border-radius: 12px !important;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05) !important;
}
.v-btn {
  width: 156px !important;
  height: 56px !important;
  text-transform: none;
  letter-spacing: normal;
}
</style>
