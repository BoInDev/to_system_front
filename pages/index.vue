<!-- pages/index.vue -->
<template>
  <div class="pa-4">
    <!-- ส่วนควบคุม: Search และปุ่ม Add -->
    <v-row align="center" class="mb-0 mt-10">
      <v-col cols="12" sm="6" md="5">
        <Search @search="handleSearch" />
      </v-col>
      <v-spacer></v-spacer>
      <v-col cols="auto">
        <v-btn color="#0A5182" @click="dialogAdd = true" large class="rounded-lg">
          <v-icon color="#FFFFFF" left>mdi-account-multiple-plus-outline</v-icon>
          <span class="white--text">ເພີ່ມພະນັກງານ</span>
        </v-btn>
      </v-col>
    </v-row>

    <!-- Dialog สำหรับเพิ่มพนักงาน -->
    <AddUserForm v-model="dialogAdd" @save="handleSaveEmployee" />

    <!-- การ์ดที่ครอบตาราง -->
    <v-card class="mt-8">
      <!-- Table Component: ส่ง props และรับ event กลับ -->
      <Table :items="tableItems" :loading="isLoading" @refresh-data="fetchAllEmployees" />
    </v-card>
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
      dialogAdd: false, // State ควบคุม Dialog เพิ่มพนักงาน
      tableItems: [],   // ข้อมูลทั้งหมดที่จะส่งให้ตาราง
      isLoading: false, // State สำหรับบอกว่ากำลังโหลดข้อมูลหรือไม่
      debounceTimer: null, // ตัวแปรสำหรับ Debounce search
    }
  },
  // เมื่อ Component โหลดเสร็จ ให้ดึงข้อมูลพนักงานทั้งหมดทันที
  mounted() {
    this.fetchAllEmployees()
  },
  methods: {

    async fetchAllEmployees() {
      this.isLoading = true
      try {
        const response = await this.$axios.$post('/api/getAll/employee');

        this.tableItems = response?.success && Array.isArray(response.message)
          ? response.message.map((user, index) => ({ ...user, id: `${user.employee_id}-${index}` }))
          : []
      } catch (error) {
        console.error("Error fetching all employees:", error)
        this.tableItems = [] // หากเกิดข้อผิดพลาด ให้เคลียร์ข้อมูล
      } finally {
        this.isLoading = false
      }
    },

    /**
     * รับคำค้นหาจาก Search component และเรียก API ค้นหา
     */
    handleSearch(query) {
      // ใช้ Debounce เพื่อลดการยิง API ขณะผู้ใช้กำลังพิมพ์
      clearTimeout(this.debounceTimer)
      this.debounceTimer = setTimeout(async () => {
        // ถ้าช่องค้นหาว่าง ให้กลับไปโหลดข้อมูลทั้งหมด
        if (!query || query.trim() === '') {
          this.fetchAllEmployees()
          return
        }

        this.isLoading = true
        try {

          const response = await this.$axios.$post('/api/search/employee', {
            params: { keyword: query }
          })
          this.tableItems = response?.success && Array.isArray(response.message)
            ? response.message.map((user, index) => ({ ...user, id: `${user.employee_id}-${index}` }))
            : []
        } catch (error) {
          console.error("Error searching employees:", error)
          this.tableItems = []
        } finally {
          this.isLoading = false
        }
      }, 500) // รอ 500ms หลังผู้ใช้หยุดพิมพ์
    },

    /**
     * เมื่อบันทึกพนักงานใหม่สำเร็จ จะถูกเรียกจาก AddUserForm
     */
    handleSaveEmployee(newEmployee) {
      // ตัวอย่าง: ปิด dialog และรีเฟรชข้อมูล
      this.dialogAdd = false;
      this.fetchAllEmployees();
      // คุณสามารถเพิ่ม logic เพิ่มเติมได้ที่นี่ เช่น แสดง snackbar
    },

  }
}
</script>

<style lang="scss" scoped>
/* Your styles here */
</style>
