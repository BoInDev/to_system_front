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
      <EmployeeTable
        :items="tableItems"
        :loading="isLoading"
        @refresh-data="fetchAllEmployees"
      />
    </v-card>

    <!-- ฟอร์มสำหรับเพิ่มพนักงาน -->
    <AddEmployeeForm
      v-model="addDialog"
      @user-saved="onEmployeeAdded"
    />
  </div>
</template>

<script>
import SearchField from '~/components/Search/index.vue'
import AddEmployeeForm from '~/components/Employee/AddEmployeeForm.vue'
import EmployeeTable from '~/components/Employee/Table.vue'

export default {
  name: 'EmployeeListPage',
  components: {
    SearchField,
    AddEmployeeForm,
    EmployeeTable,
  },
  data() {
    return {
      addDialog: false,
      tableItems: [],
      isLoading: false,
      debounceTimer: null,
    }
  },
  mounted() {
    this.fetchAllEmployees()
  },
  methods: {
    async fetchAllEmployees() {
      this.isLoading = true
      try {
        const response = await this.$axios.$post('/api/getAll/employee')
        if (response?.success && Array.isArray(response.message)) {
          const filteredUsers = response.message.filter(user => {
            const role = user.role_name?.toLowerCase()
            return role !== 'admin' && role !== 'superadmin'
          })
          this.tableItems = filteredUsers.map((user, idx) => ({
            ...user,
            id: `${user.employee_id}-${idx}`,
          }))
        } else {
          this.tableItems = []
        }
      } catch (error) {
        console.error("Error fetching all employees:", error)
        this.tableItems = []
      } finally {
        this.isLoading = false
      }
    },

    handleSearch(query) {
      clearTimeout(this.debounceTimer)
      this.debounceTimer = setTimeout(async () => {
        if (!query || query.trim() === '') {
          this.fetchAllEmployees()
          return
        }

        this.isLoading = true
        try {
          const payload = { search_box: query.trim() };
          const response = await this.$axios.$post('/api/search/employee', payload);

          let employeeData = [];

          // ตรวจสอบว่า response ที่ได้เป็น Array โดยตรงหรือไม่
          if (Array.isArray(response)) {
            employeeData = response;
          }
          // หรือเป็นโครงสร้างแบบ object ที่เราเคยใช้
          else if (response?.success && Array.isArray(response.message)) {
            employeeData = response.message;
          }

          // กรองและ map ข้อมูลจาก employeeData ที่เราได้มา
          const filteredUsers = employeeData.filter(user => {
            const role = user.role_name?.toLowerCase()
            return role !== 'admin' && role !== 'superadmin'
          })
          this.tableItems = filteredUsers.map((user, idx) => ({
            ...user,
            id: `${user.employee_id || idx}-${idx}`,
          }))

        } catch (error) {
          console.error("Error searching employees:", error)
          this.tableItems = []
        } finally {
          this.isLoading = false
        }
      }, 500)
    },

    openAddEmployeeDialog() {
      this.addDialog = true
    },

    onEmployeeAdded() {
      console.log('Employee added successfully, refreshing table...')
      this.fetchAllEmployees()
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
