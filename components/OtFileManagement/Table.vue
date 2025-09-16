<!-- components/Employee/Table.vue -->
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
        </tbody>
      </v-simple-table>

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
  </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex'
import EditUserForm from "@/components/Employee/EditUserForm.vue"
import RefreshPasswordForm from "@/components/ManageUsers/Refresh.vue"
import SuccessDialog from '@/components/Shared/SuccessDialog.vue'

export default {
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
    }
  },
  computed: {
    ...mapGetters('authUser', ['deleteUserStatus']),
    // 3. แก้ไข computed ให้ใช้ this.items จาก props
    totalPages() {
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
  },
  methods: {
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
  }
}
</script>

<style scoped>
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
