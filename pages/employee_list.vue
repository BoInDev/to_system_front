
<!-- employee_list.vue -->
<template>
  <div class="pa-4">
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
        >
          <v-icon color="#FFFFFF" left>mdi-account-multiple-plus-outline</v-icon>
          <span class="white--text">ເພີ່ມພະນັກງານ</span>
        </v-btn>
      </v-col>
    </v-row>

    <!--
      - เพิ่ม v-model="dialog" เพื่อควบคุมการแสดงผล
      - เพิ่ม @save="handleSave" เพื่อรับข้อมูลเมื่อกดบันทึก
    -->
    <AddEmployeeForm
      v-model="dialog"
      @save="handleSaveEmployee"
    />

    <!-- ----------------------------------------------------------- -->
    <v-card class="mt-2">
      <!-- Table Component should be here -->
      <Table/>
    </v-card>
  </div>
</template>

<script>
import SearchField from '~/components/Search/index.vue'
import AddEmployeeForm from '~/components/Employee/AddEmployeeForm.vue'
import Table from '~/components/Employee/Table.vue'

export default {
  name: 'IndexPage',
  components: {
    SearchField,
    AddEmployeeForm,
    Table
  },
  // 1. เพิ่ม data property เพื่อควบคุม dialog
  data() {
    return {
      dialog: false,
    }
  },
  methods: {
    handleSearch(query) {
      console.log('ຄົ້ນຫາ:', query);
    },
    // 2. แก้ไข method นี้ให้เปลี่ยนค่า dialog เป็น true
    openAddEmployeeDialog() {
      console.log('ກົດປຸ່ມເພີ່ມພະນັກງານ!');
      this.dialog = true; // <-- บรรทัดนี้สำคัญที่สุด
    },
    // (เสริม) สร้าง method เพื่อรับข้อมูลหลังจากกดบันทึกในฟอร์ม
    handleSaveEmployee(employeeData) {
      console.log('ข้อมูลพนักงานใหม่ที่ต้องบันทึก:', employeeData);
      // ณ จุดนี้ คุณสามารถนำ employeeData ไปยิง API เพื่อบันทึกข้อมูลได้
    }
  },
}
</script>

<style lang="scss" scoped>
  .v-card {
    border-radius: 12px !important;
  }
  .v-btn {
    width: 156px !important;
    height: 56px !important;
  }
</style>
