<<<<<<< HEAD
<!-- components/Employee/Table.vue -->
=======
<!-- components/OtFileManagement/Table.vue -->
>>>>>>> 0df97557525c79518a7127ae1022ce54f9fadbab
<template>
  <div class="table-container">
    <!-- ใช้ loading prop ที่ส่งมาจาก component แม่ -->
    <div v-if="loading" class="status-overlay">
      <v-progress-circular indeterminate color="#004D8C" size="64" />
      <p class="mt-4 grey--text">ກຳລັງໂຫຼດຂໍ້ມູນ...</p>
    </div>

    <!-- Table Content -->
    <template v-else>
      <v-simple-table class="table-responsive">
        <thead>
<<<<<<< HEAD
          <tr style="background-color: #BCE2FB; position: sticky; top: 0; z-index: 1;">
            <th class="text-left">ລຳດັບ</th>
            <th class="text-left">ຊື່</th>
            <th class="text-left">ນາມສະກຸນ</th>
            <th class="text-left">ເພດ</th>
            <th class="text-left">ບ້ານ</th>
            <th class="text-left">ເມືອງ</th>
            <th class="text-left">ແຂວງ</th>
            <th class="text-left">ຕຳແໜ່ງ</th>
            <th class="text-left">ເບີໂທ</th>
            <th class="text-center">ຈັດການ</th>
          </tr>
        </thead>
        <tbody>
          <!-- No Data State -->
          <tr v-if="paginatedDesserts.length === 0">
            <td colspan="10" class="text-center py-6">
              <v-icon large color="grey lighten-1">mdi-database-off-outline</v-icon>
              <p class="mt-2 grey--text text--darken-1">ບໍ່ພົບຂໍ້ມູນພະນັກງານ</p>
            </td>
          </tr>
          <!-- Data Rows (ใช้ paginatedDesserts ที่มาจาก computed เหมือนเดิม) -->
          <tr v-for="(item, index) in paginatedDesserts" :key="item.id" :class="index % 2 === 0 ? 'odd-row' : 'even-row'">
            <td class="text-left">{{ (page - 1) * itemsPerPage + index + 1 }}</td>
            <td class="text-left">{{ item.first_name }}</td>
            <td class="text-left">{{ item.last_name }}</td>
            <td class="text-left">{{ item.gender }}</td>
            <td class="text-left">{{ item.village_name }}</td>
            <td class="text-left">{{ item.district_name }}</td>
            <td class="text-left">{{ item.province_name }}</td>
            <td class="text-left">{{ item.role_name }}</td>
            <td class="text-left">{{ item.phone_number }}</td>
            <td class="text-center">
              <v-btn icon color="#0777C2" @click="openEditDialog(item)">
                <v-icon>mdi-pencil-outline</v-icon>
              </v-btn>
              <v-tooltip bottom v-if="item.employee_id === user?.employee_id">
                <template v-slot:activator="{ on, attrs }">
                  <div v-on="on" v-bind="attrs" style="display:inline-block">
                    <v-btn icon color="grey" disabled><v-icon>mdi-delete</v-icon></v-btn>
                  </div>
                </template>
                <span>ບໍ່ສາມາດລຶບຂໍ້ມູນຕົວເອງໄດ້</span>
              </v-tooltip>
              <v-btn v-else icon color="#CE2122" @click="openDeleteDialog(item)">
                <v-icon>mdi-delete</v-icon>
              </v-btn>
            </td>
          </tr>
=======
          <tr style="background-color: #BCE2FB;">
            <th class="text-center header-text"
              style="min-width: 80px; position: sticky; top: 0; background-color: #BCE2FB; z-index: 1;">ລຳດັບ</th>
            <th class="text-center header-text"
              style="min-width: 200px; position: sticky; top: 0; background-color: #BCE2FB; z-index: 1;">ຊື່ ແລະ
              ນາມສະກຸນ</th>
            <th class="text-center header-text"
              style="min-width: 120px; position: sticky; top: 0; background-color: #BCE2FB; z-index: 1;">ຕຳແໜ່ງ</th>
            <th class="text-center header-text"
              style="min-width: 150px; position: sticky; top: 0; background-color: #BCE2FB; z-index: 1;">
              ຈຳນວນຊົ່ວໂມງໂອທີທັງໝົດໃນໜຶ່ງເດືອນ</th>
            <th class="text-center header-text"
              style="min-width: 120px; position: sticky; top: 0; background-color: #BCE2FB; z-index: 1;">ຈັດການ</th>
          </tr>
        </thead>
        <tbody>
          <!-- Loading State -->
          <template v-if="loading">
            <tr>
              <td colspan="5" class="text-center py-8">
                <v-progress-circular indeterminate color="primary" size="40"></v-progress-circular>
                <div class="mt-2">ກຳລັງໂຫຼດຂໍ້ມູນ...</div>
              </td>
            </tr>
          </template>

          <!-- Error State -->
          <template v-else-if="error">
            <tr>
              <td colspan="5" class="text-center py-8 red--text">
                <v-icon large color="red lighten-1">mdi-alert-circle-outline</v-icon>
                <div class="mt-2">{{ error }}</div>
                <v-btn small color="primary" class="mt-2" @click="fetchData">
                  ລອງໃໝ່
                </v-btn>
              </td>
            </tr>
          </template>

          <!-- Data Rows -->
          <template v-else-if="paginatedData.length > 0">
            <tr v-for="(item, index) in paginatedData" :key="item.employee_id || item.emp_id || index"
              :class="index % 2 === 0 ? 'odd-row' : 'even-row'">
              <td class="text-center">{{ item.no }}</td>
              <td class="text-left">{{ item.name }}</td>
              <td class="text-center">{{ item.position }}</td>
              <td class="text-center">{{ item.hours }} ຊົ່ວໂມງ</td>
              <td class="text-center">
                <v-btn icon color="#2196F3" @click="handlePrintItem(item)">
                  <v-icon>mdi-printer</v-icon>
                </v-btn>
              </td>
            </tr>
          </template>

          <!-- No Data State -->
          <template v-else>
            <tr>
              <td colspan="100" class="text-center py-8 grey--text">
                <v-icon large color="grey lighten-1">mdi-inbox-arrow-down-outline</v-icon>
                <div class="mt-2">ບໍ່ມີຂໍ້ມູນລາຍງານສຳລັບເດືອນນີ້</div>
                <div class="mt-2 text-caption">Debug: reportData.length = {{ reportData.length }}</div>
                <div class="mt-1 text-caption">Year: {{ year }}, Month: {{ month }}</div>
                <div class="mt-1 text-caption">Loading: {{ loading }}, Error: {{ error }}</div>
                <div class="mt-1 text-caption">First item: {{ reportData[0] ? JSON.stringify(reportData[0]) : 'No data'
                }}</div>
                <div class="mt-1 text-caption">Paginated data length: {{ paginatedData.length }}</div>
                <div class="mt-1 text-caption">First paginated item: {{ paginatedData[0] ?
                  JSON.stringify(paginatedData[0]) : 'No data' }}</div>
                <v-btn small @click="fetchData" class="mt-2">Refresh Data</v-btn>
              </td>
            </tr>
          </template>
>>>>>>> 0df97557525c79518a7127ae1022ce54f9fadbab
        </tbody>
      </v-simple-table>

<<<<<<< HEAD
      <!-- Pagination -->
      <div v-if="totalPages > 1" class="pagination-wrapper">
        <v-pagination v-model="page" :length="totalPages" :total-visible="$vuetify.breakpoint.smAndDown ? 5 : 7" />
      </div>
    </template>

    <!-- Dialogs for Edit, Refresh, Delete (Remains Unchanged) -->
    <EditUserForm v-model="editDialog" :edited-user="selectedUser" @user-updated="onUserUpdated" />
    <RefreshPasswordForm v-model="refreshDialog" :user="userToRefresh" />
    <SuccessDialog v-model="successDialogVisible" :message="successMessage" />

    <!-- Delete Confirmation Dialog (Remains Unchanged) -->
    <v-dialog v-model="dialogDelete" max-width="478px" persistent>
      <v-card class="pa-4 text-center">
        <v-card-text class="d-flex flex-column align-center pa-0 pt-6 mb-10">
          <div class="delete-icon">!</div>
          <h3 class="dialog-title mb-2">ທ່ານຕ້ອງການລຶບແທ້ບໍ?</h3>
          <p class="grey--text">ໃສ່ລະຫັດຜ່ານ Super Admin ເພື່ອຢືນຢັນການລົບ '{{ itemToDelete?.full_name }}'</p>
          <v-text-field v-model="superAdminPassword" label="ລະຫັດຜ່ານ Super Admin" :type="showPassword ? 'text' : 'password'" :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'" outlined dense hide-details="auto" class="mt-4" style="width: 80%;" @click:append="showPassword = !showPassword" @keydown.enter="deleteItemConfirm" />
          <p v-if="deleteError" class="red--text text-caption mt-2">{{ deleteError }}</p>
        </v-card-text>
        <v-card-actions class="justify-center mt-4 pa-0">
          <v-btn depressed large color="#E0E0E0" @click="closeDeleteDialog" :disabled="isDeleting" style="width: 140px;">ຍົກເລີກ</v-btn>
          <v-btn depressed large color="#004D8C" dark @click="deleteItemConfirm" :loading="isDeleting" style="width: 140px;">ຢືນຢັນ</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
=======
    <!-- Pagination -->
    <div v-if="totalPages > 1" class="pagination-wrapper">
      <v-pagination v-model="currentPage" :length="totalPages" :total-visible="$vuetify.breakpoint.smAndDown ? 5 : 7"
        class="custom-pagination"></v-pagination>
    </div>
>>>>>>> 0df97557525c79518a7127ae1022ce54f9fadbab
  </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex'
import EditUserForm from "@/components/Employee/EditUserForm.vue"
import RefreshPasswordForm from "@/components/ManageUsers/Refresh.vue"
import SuccessDialog from '@/components/Shared/SuccessDialog.vue'

export default {
<<<<<<< HEAD
  name: 'EmployeeTable',
  components: { EditUserForm, RefreshPasswordForm, SuccessDialog },
  // 1. รับ props จาก component แม่
  props: {
    items: {
      type: Array,
      default: () => [],
    },
    loading: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      user: null,
      page: 1,
      itemsPerPage: 8,
      dialogDelete: false,
      editDialog: false,
      refreshDialog: false,
      itemToDelete: null,
      selectedUser: null,
      userToRefresh: null,
      superAdminPassword: '',
      showPassword: false,
      deleteError: null,
      successDialogVisible: false,
      successMessage: '',
    }
  },
  // 2. ลบ async fetch() ทั้งหมดออกไป
  mounted() {
    if (process.client) {
      const userData = localStorage.getItem('user')
      if (userData) this.user = JSON.parse(userData)
=======
  name: 'OtFileManagementTable',
  props: {
    year: {
      type: Number,
      required: true,
      default: () => new Date().getFullYear()
    },
    month: {
      type: Number,
      required: true,
      default: () => new Date().getMonth() + 1
    }
  },
  data() {
    return {
      loading: false,
      error: null,
      reportData: [],
      currentPage: 1,
      itemsPerPage: 8
>>>>>>> 0df97557525c79518a7127ae1022ce54f9fadbab
    }
  },
  computed: {
    ...mapGetters('authUser', ['deleteUserStatus']),
    // 3. แก้ไข computed ให้ใช้ this.items จาก props
    totalPages() {
<<<<<<< HEAD
      return Math.ceil(this.items.length / this.itemsPerPage)
    },
    paginatedDesserts() {
      // เมื่อหน้าเปลี่ยน, ให้ reset scroll ไปด้านบนสุด
      if (this.page > this.totalPages && this.totalPages > 0) {
        this.page = this.totalPages;
      }
      return this.items.slice((this.page - 1) * this.itemsPerPage, this.page * this.itemsPerPage)
    },
    isDeleting() {
      return this.deleteUserStatus === 'loading'
    },
=======
      return Math.ceil(this.reportData.length / this.itemsPerPage)
    },
    paginatedData() {
      const start = (this.currentPage - 1) * this.itemsPerPage
      const end = start + this.itemsPerPage
      const source = Array.isArray(this.reportData) ? this.reportData : []
      const slicedData = source.slice(start, end)

      return slicedData.map((item, index) => ({
        ...item,
        no: start + index + 1,
        name: item.full_name || `${item.first_name || ''} ${item.last_name || ''}`.trim(),
        position: item.role_name || 'ບໍ່ລະບຸ',
        hours: item.total_hours_in_month || item.total_hours || 0
      }))
    }
  },
  watch: {
    year: {
      handler() {
        this.currentPage = 1
        this.fetchData()
      },
      immediate: false
    },
    month: {
      handler() {
        this.currentPage = 1
        this.fetchData()
      },
      immediate: false
    }
>>>>>>> 0df97557525c79518a7127ae1022ce54f9fadbab
  },
  async mounted() {
    console.log('Component mounted with props:', { year: this.year, month: this.month })

    // Check if user is authenticated
    if (process.client) {
      const token = localStorage.getItem('token')
      console.log('Token exists:', !!token)
      if (!token) {
        this.error = 'ບໍ່ມີການເຂົ້າສູ່ລະບົບ'
        return
      }
    }

    await this.fetchData()
  },
  methods: {
<<<<<<< HEAD
    ...mapActions('authUser', ['deleteUser', 'resetDeleteUserStatus']),
    openEditDialog(item) { this.selectedUser = { ...item }; this.editDialog = true },
    onUserUpdated() {
      // 4. เปลี่ยนจากการเรียก $fetch() เป็นการส่ง event บอกแม่ให้โหลดข้อมูลใหม่
      this.$emit('refresh-data')
      this.successMessage = 'ອັບເດດສຳເລັດ';
      this.successDialogVisible = true
    },
    openDeleteDialog(item) { this.itemToDelete = item; this.dialogDelete = true },
    closeDeleteDialog() {
      this.dialogDelete = false; this.itemToDelete = null; this.superAdminPassword = '';
      this.deleteError = null; this.showPassword = false; this.resetDeleteUserStatus();
    },
    async deleteItemConfirm() {
      if (!this.superAdminPassword.trim()) { this.deleteError = 'ກະລຸນາໃສ່ລະຫັດຜ່ານ.'; return }
      this.deleteError = null
      const result = await this.deleteUser({ employee_id: this.itemToDelete.employee_id, employee_password: this.superAdminPassword })
      if (result.success) {
        this.closeDeleteDialog();
        // 5. ส่ง event บอกแม่ให้โหลดข้อมูลใหม่
        this.$emit('refresh-data')
        this.successMessage = 'ລຶບສຳເລັດ';
        this.successDialogVisible = true
      }
      else this.deleteError = result.message
    },
    openRefreshDialog(item) { this.userToRefresh = { ...item }; this.refreshDialog = true }
=======
    async fetchData() {
      console.log('Fetching data for year:', this.year, 'month:', this.month)
      this.loading = true
      this.error = null
      this.currentPage = 1

      try {
        const payload = {
          year: this.year,
          month: this.month
        }
        console.log('Sending payload to API:', payload)
        const response = await this.$store.dispatch('manage_ot/viewAllOTByMonth', payload)

        console.log('API Response:', response)

        if (response.success) {
          // Prefer monthly_summary for table display; fallback to daily_records
          const message = response.message || {}
          this.reportData = Array.isArray(message.monthly_summary)
            ? message.monthly_summary
            : Array.isArray(message.daily_records)
              ? message.daily_records
              : []
          console.log('Report data set:', this.reportData)
          console.log('First item structure:', this.reportData[0])
          console.log('Full response message:', response.message)
        } else {
          this.error = response.message || 'ບໍ່ສາມາດໂຫຼດຂໍ້ມູນໄດ້'
          this.reportData = []
          console.log('API returned error:', this.error)
        }
      } catch (error) {
        console.error('Error fetching OT data:', error)
        this.error = 'ບໍ່ມີຂໍ້ມູນການເຮັດ OT'
        this.reportData = []
      } finally {
        this.loading = false
        console.log('Loading finished. Report data length:', this.reportData.length)
      }
    },

    handlePrintItem(item) {
      this.$emit('print-item', item)
    },

    getAllDataForPrint() {
      const source = Array.isArray(this.reportData) ? this.reportData : []
      const mapped = source.map((item, idx) => ({
        ...item,
        no: idx + 1,
        name: item.full_name || `${item.first_name || ''} ${item.last_name || ''}`.trim(),
        position: item.role_name || 'ບໍ່ລະບຸ',
        hours: item.total_hours_in_month || item.total_hours || 0
      }))
      this.$emit('print-all', mapped)
    }
>>>>>>> 0df97557525c79518a7127ae1022ce54f9fadbab
  }
}
</script>

<style scoped>
<<<<<<< HEAD
/* The original styles remain unchanged */
.table-container { position: relative; border: 1px solid #EAEAEA; border-radius: 8px; background:#fff; width:100%; box-shadow:0 4px 8px rgba(0,0,0,0.05); display:flex; flex-direction:column; overflow-y:auto; max-height:75vh; }
.status-overlay { display:flex; flex-direction:column; justify-content:center; align-items:center; min-height:400px; width:100%; }
.odd-row { background:#fff; } .even-row { background:#F5FAFE; }
.v-simple-table tbody tr:hover { background:#E1F0FD !important; }
.header-text { color:#333; font-weight:600; }
.pagination-wrapper { display:flex; justify-content:center; align-items:center; padding:16px 0; border-top:1px solid #EAEAEA; background:#fff; }
.dialog-title { font-weight:bold; color:#303030; }
.delete-icon { width:100px;height:100px;border-radius:50%;border:2px solid #F8BB86; font-size:60px;color:#F8BB86; font-weight:bold; display:flex; align-items:center; justify-content:center; margin-bottom:10px; }
</style>
=======
/* ກອງຕາຕະລາງຫລັກ */
.table-container {
  position: relative;
  border: 1px solid #EAEAEA;
  border-radius: 8px;
  background-color: #fff;
  width: 100%;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  max-height: 70vh;
}

/* ສີພື້ນແຖວ */
::v-deep .odd-row {
  background-color: #FFFFFF !important;
}

::v-deep .even-row {
  background-color: #F5FAFE !important;
}

::v-deep .v-simple-table tbody tr:hover {
  background-color: #E1F0FD !important;
}

/* ຫົວຂໍ້ */
.header-text {
  color: #333 !important;
  font-size: 1rem !important;
  font-weight: 600;
}

/* ຈັດຂໍ້ຄວາມຊິດຊ້າຍ */
::v-deep .text-left {
  text-align: left !important;
  padding-left: 16px !important;
}

/* ຕຳແໜ່ງ Pagination */
.pagination-wrapper {
  position: sticky;
  bottom: 0;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 16px 0;
  background-color: #fff;
  border-top: 1px solid #EAEAEA;
  z-index: 2;
}

/* Custom styles for pagination */
::v-deep .v-pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0;
}

::v-deep .v-pagination__item {
  margin: 0 4px;
  box-shadow: none !important;
  border: 1px solid #E0E0E0;
  background-color: #fff !important;
}

::v-deep .v-pagination__item--active {
  background-color: #0A5182 !important;
  border-color: #0A5182;
  color: #fff !important;
}

::v-deep .v-pagination__navigation {
  box-shadow: none !important;
  border: 1px solid #E0E0E0;
  background-color: #fff !important;
  margin: 0 4px;
}
</style>
>>>>>>> 0df97557525c79518a7127ae1022ce54f9fadbab
