<!-- pages/index.vue -->
<template>
  <div class="pa-4">
    <v-row align="center" class="mb-0 mt-10">
      <v-col cols="12" sm="6" md="5">
        <Search @search="Search" />
      </v-col>
      <v-spacer></v-spacer>

      <v-col cols="auto">
        <v-btn
          color="#0A5182"
          @click="openAddEmployeeDialog()"
          large
          class="rounded-lg"
        >
          <v-icon color="#FFFFFF" left>mdi-account-multiple-plus-outline</v-icon>
          <span class="white--text">ເພີ່ມພະນັກງານ</span>
        </v-btn>
      </v-col>
    </v-row>

    <!-- Dialog AddUserForm -->
    <AddUserForm
      v-model="dialog"
      @save="handleSaveEmployee"
    />

    <!-- ----------------------------------------------------------- -->
    <v-card class="mt-8">
      <Table/>
    </v-card>
    <ManageUsersAddUserForm :key="1" ref="Create_Employee" />
  </div>
</template>

<script>
import Search from '../components/Search/index.vue'
import Table from '../components/ManageUsers/Table.vue'
import AddUserForm from '../components/ManageUsers/AddUserForm.vue'

export default {
  components: {
    Table,
    Search,
    AddUserForm
  },
  data() {
    return {
      dialog: false, // ✅ ตัวแปรควบคุม AddUserForm
      employees: []  // เก็บรายชื่อพนักงาน (ถ้าต้องใช้)
    }
  },
  methods: {
    // เปิด dialog
    openAddEmployeeDialog() {
this.$refs['Create_Employee'].dialog = true
    },

    // บันทึกข้อมูลพนักงาน
    handleSaveEmployee(employee) {
      this.employees.push(employee) // เก็บไว้ใน state (หรือส่งไป backend ก็ได้)
      console.log("Saved Employee:", employee)
    },

    // ฟังก์ชัน Search (กัน error)
    Search(query) {
      console.log("Searching:", query)
    }
  }
}
</script>

<style lang="scss" scoped>
</style>
