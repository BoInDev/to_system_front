<!-- components/Employee/Table.vue -->
<template>
  <div class="table-container">
    <!-- Loading / Error State -->
    <div v-if="$fetchState.pending" class="status-overlay">
      <v-progress-circular indeterminate color="#004D8C" size="64" />
      <p class="mt-4 grey--text">ກຳລັງໂຫຼດຂໍ້ມູນ...</p>
    </div>
    <div v-else-if="$fetchState.error" class="status-overlay">
      <v-icon large color="error">mdi-alert-circle-outline</v-icon>
      <p class="mt-4 error--text">{{ $fetchState.error.message }}</p>
      <v-btn small color="primary" @click="$fetch">ລອງໃໝ່</v-btn>
    </div>

    <!-- Table Content -->
    <template v-else>
      <v-simple-table class="table-responsive">
        <thead>
          <tr style="background-color: #BCE2FB; position: sticky; top: 0; z-index: 1;">
            <th class="text-center">ລຳດັບ</th>
            <th class="text-center">ຊື່-ນາມສະກຸນ</th>
            <th class="text-center">ຕຳແໜ່ງ</th>
            <th class="text-center">ສະຖານະ</th>
            <th class="text-center">ຈັດການ</th>
          </tr>
        </thead>
        <tbody>
          <!-- No Data State -->
          <tr v-if="paginatedDesserts.length === 0">
            <td colspan="5" class="text-center py-6">
              <v-icon large color="grey lighten-1">mdi-database-off-outline</v-icon>
              <p class="mt-2 grey--text text--darken-1">ບໍ່ພົບຂໍ້ມູນພະນັກງານ</p>
            </td>
          </tr>
          <!-- Data Rows -->
          <tr v-for="(item, index) in paginatedDesserts" :key="item.id" :class="index % 2 === 0 ? 'odd-row' : 'even-row'">
            <td class="text-center">{{ (page - 1) * itemsPerPage + index + 1 }}</td>
            <td class="text-center">{{ item.full_name }}</td>
            <td class="text-center">{{ item.role_name }}</td>
            <td class="text-center">
              <v-chip :color="item.status === 'Active' ? 'green' : 'red'" dark small>
                {{ item.status || 'Active' }}
              </v-chip>
            </td>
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
              <v-btn icon color="#6A6A6A" @click="openRefreshDialog(item)">
                <v-icon>mdi-lock-reset</v-icon>
              </v-btn>
            </td>
          </tr>
        </tbody>
      </v-simple-table>

      <!-- Pagination -->
      <div v-if="totalPages > 1" class="pagination-wrapper">
        <v-pagination v-model="page" :length="totalPages" :total-visible="$vuetify.breakpoint.smAndDown ? 5 : 7" />
      </div>
    </template>

    <!-- Dialogs for Edit, Refresh, Delete -->
    <EditUserForm v-model="editDialog" :edited-user="selectedUser" @user-updated="onUserUpdated" />
    <RefreshPasswordForm v-model="refreshDialog" :user="userToRefresh" />
    <SuccessDialog v-model="successDialogVisible" :message="successMessage" />

    <!-- Delete Confirmation Dialog -->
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
  </div>
</template>

<script>
// โค้ดส่วน script ทั้งหมดของคุณที่ให้มาตอนแรกนั้นถูกต้องแล้ว
// ไม่จำเป็นต้องแก้ไขอะไรในส่วนนี้เลย เพราะมันทำงานสมบูรณ์ในตัวของมันเอง
import { mapActions, mapGetters } from 'vuex'
import EditUserForm from "@/components/Employee/EditUserForm.vue"
import RefreshPasswordForm from "@/components/ManageUsers/Refresh.vue"
import SuccessDialog from '@/components/Shared/SuccessDialog.vue'

export default {
  name: 'EmployeeTable', // เพิ่ม name property
  components: { EditUserForm, RefreshPasswordForm, SuccessDialog },
  data() {
    return {
      user: null, desserts: [], page: 1, itemsPerPage: 8, dialogDelete: false,
      editDialog: false, refreshDialog: false, itemToDelete: null, selectedUser: null,
      userToRefresh: null, superAdminPassword: '', showPassword: false, deleteError: null,
      successDialogVisible: false, successMessage: '',
    }
  },
  async fetch() {
    try {
      const response = await this.$axios.$post('/api/getAll/employee');
      this.desserts = response?.success && Array.isArray(response.message)
        ? response.message.map((user, idx) => ({ ...user, id: `${user.employee_id}-${idx}` }))
        : []
    } catch {
      this.desserts = []
    }
  },
  mounted() {
    if (process.client) {
      const userData = localStorage.getItem('user')
      if (userData) this.user = JSON.parse(userData)
    }
  },
  computed: {
    ...mapGetters('authUser', ['deleteUserStatus']),
    totalPages() { return Math.ceil(this.desserts.length / this.itemsPerPage) },
    paginatedDesserts() { return this.desserts.slice((this.page-1)*this.itemsPerPage, this.page*this.itemsPerPage) },
    isDeleting() { return this.deleteUserStatus === 'loading' }
  },
  methods: {
    ...mapActions('authUser', ['deleteUser', 'resetDeleteUserStatus']),
    openEditDialog(item) { this.selectedUser = { ...item }; this.editDialog = true },
    onUserUpdated() { this.$fetch(); this.successMessage = 'ອັບເດດສຳເລັດ'; this.successDialogVisible = true },
    openDeleteDialog(item) { this.itemToDelete = item; this.dialogDelete = true },
    closeDeleteDialog() {
      this.dialogDelete = false; this.itemToDelete = null; this.superAdminPassword = '';
      this.deleteError = null; this.showPassword = false; this.resetDeleteUserStatus();
    },
    async deleteItemConfirm() {
      if (!this.superAdminPassword.trim()) { this.deleteError = 'ກະລຸນາໃສ່ລະຫັດຜ່ານ.'; return }
      this.deleteError = null
      const result = await this.deleteUser({ employee_id: this.itemToDelete.employee_id, employee_password: this.superAdminPassword })
      if (result.success) { this.closeDeleteDialog(); await this.$fetch(); this.successMessage = 'ລຶບສຳເລັດ'; this.successDialogVisible = true }
      else this.deleteError = result.message
    },
    openRefreshDialog(item) { this.userToRefresh = { ...item }; this.refreshDialog = true }
  }
}
</script>

<style scoped>
.table-container { position: relative; border: 1px solid #EAEAEA; border-radius: 8px; background:#fff; width:100%; box-shadow:0 4px 8px rgba(0,0,0,0.05); display:flex; flex-direction:column; overflow-y:auto; max-height:75vh; }
.status-overlay { display:flex; flex-direction:column; justify-content:center; align-items:center; min-height:400px; width:100%; }
.odd-row { background:#fff; } .even-row { background:#F5FAFE; }
.v-simple-table tbody tr:hover { background:#E1F0FD !important; }
.header-text { color:#333; font-weight:600; }
.pagination-wrapper { display:flex; justify-content:center; align-items:center; padding:16px 0; border-top:1px solid #EAEAEA; background:#fff; }
.dialog-title { font-weight:bold; color:#303030; }
.delete-icon { width:100px;height:100px;border-radius:50%;border:2px solid #F8BB86; font-size:60px;color:#F8BB86; font-weight:bold; display:flex; align-items:center; justify-content:center; margin-bottom:10px; }
</style>
