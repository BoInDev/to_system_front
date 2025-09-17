<!-- components/ManageUsers/Table.vue -->
<template>
  <div class="table-container">
    <!-- สถานะ Loading: แสดงผลตาม props 'loading' ที่ได้รับมา -->
    <div v-if="loading" class="loading-state">
      <p>ກຳລັງໂຫຼດ...</p>
      <v-progress-circular indeterminate color="primary"></v-progress-circular>
    </div>

    <!-- ตารางข้อมูล: แสดงเมื่อ loading เสร็จแล้ว และมีข้อมูล (items.length > 0) -->
    <div v-else-if="items.length > 0">
      <div class="table-wrapper">
        <v-simple-table>
          <thead>
            <tr style="background-color: #BCE2FB;">
              <th class="text-center">ລຳດັບ</th>
              <th class="text-center">ຊື່-ນາມສະກຸນ</th>
              <th class="text-center">ຕຳແໜ່ງ</th>
              <th class="text-center">ສະຖານະ</th>
              <th class="text-center">ຈັດການ</th>
            </tr>
          </thead>
          <tbody>
            <!-- วนลูปข้อมูลจาก paginatedItems ที่คำนวณจาก props 'items' -->
            <tr
              v-for="(item, index) in paginatedItems"
              :key="item.id"
              :class="index % 2 === 0 ? 'odd-row' : 'even-row'"
            >
              <td class="text-center">{{ (page - 1) * itemsPerPage + index + 1 }}</td>
              <td class="text-center">{{ item.full_name }}</td>
              <td class="text-center">{{ item.role_name }}</td>
              <td class="text-center">{{ item.status || 'Active' }}</td>
              <td class="text-center">
                <v-btn icon color="#0777C2" @click="openEditDialog(item)">
                  <v-icon>mdi-pencil-outline</v-icon>
                </v-btn>
                <v-btn v-if="item?.employee_id === user?.employee_id" icon color="grey" disabled>
                  <v-icon>mdi-delete</v-icon>
                </v-btn>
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
      </div>

      <!-- Pagination -->
      <v-pagination
        v-if="totalPages > 1"
        v-model="page"
        :length="totalPages"
        :total-visible="$vuetify.breakpoint.smAndDown ? 5 : 7"
        class="mt-4"
      />
    </div>

    <!-- สถานะไม่มีข้อมูล: แสดงเมื่อ loading เสร็จแล้ว แต่ไม่มีข้อมูล -->
    <div v-else class="error-state">
      <p>ບໍ່ມີຂໍ້ມູນ</p>
    </div>

    <!-- Dialogs ต่างๆ (โค้ดส่วนนี้ทำงานภายใน component เหมือนเดิม) -->
    <EditUserForm v-model="editDialog" :edited-user="selectedUser" @user-updated="onUserUpdated" @input="onEditDialogInput" />
    <RefreshPasswordForm v-model="refreshDialog" :user="userToRefresh"/>
    <SuccessDialog v-model="successDialogVisible" :message="successMessage"/>
    <v-dialog v-model="dialogDelete" max-width="460px" persistent>
      <v-card class="text-center pa-5">
        <v-icon size="48" color="#F89923">mdi-alert-circle-outline</v-icon>
        <v-card-title class="text-h6 font-weight-bold justify-center">
          ທ່ານຕ້ອງການລຶບແທ້ບໍ?
        </v-card-title>
        <v-card-text>
          <p>ໃສ່ລະຫັດຜ່ານ Super Admin ເພື່ອຢືນຢັນ</p>
          <v-text-field
            v-model="superAdminPassword"
            label="ລະຫັດຜ່ານ"
            :type="showPassword ? 'text' : 'password'"
            :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
            outlined dense
            @click:append="showPassword = !showPassword"
            @keydown.enter="deleteItemConfirm"
          />
          <p v-if="deleteError" class="red--text text-caption mt-1">{{ deleteError }}</p>
        </v-card-text>
        <v-card-actions class="justify-center">
          <v-btn text @click="closeDeleteDialog" :disabled="isDeleting">ຍົກເລີກ</v-btn>
          <v-btn color="primary" @click="deleteItemConfirm" :loading="isDeleting" :disabled="isDeleting">
            ຢືນຢັນ
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex'
import EditUserForm from "@/components/ManageUsers/EditUserForm.vue"
import RefreshPasswordForm from "@/components/ManageUsers/Refresh.vue"
import SuccessDialog from '@/components/Shared/SuccessDialog.vue'

export default {
  components: { EditUserForm, RefreshPasswordForm, SuccessDialog },
  // 1. รับ Props จาก Parent Component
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
  mounted() {
    if (process.client) {
      const userData = localStorage.getItem('user')
      if (userData) {
        this.user = JSON.parse(userData)
      }
    }
  },
  computed: {
    ...mapGetters('authUser', ['deleteUserStatus']),
    // 2. คำนวณค่าต่างๆ จาก props 'items' ที่ได้รับมา
    totalPages() {
      return Math.ceil(this.items.length / this.itemsPerPage)
    },
    paginatedItems() {
      const start = (this.page - 1) * this.itemsPerPage
      return this.items.slice(start, start + this.itemsPerPage)
    },
    isDeleting() {
      return this.deleteUserStatus === 'loading';
    }
  },
  methods: {
    ...mapActions('authUser', ['deleteUser', 'resetDeleteUserStatus']),
    openEditDialog(item) {
      this.selectedUser = { ...item }
      if (!this.editDialog) this.editDialog = true
    },
    onEditDialogInput(val) {
      // keep single source of truth, avoid re-opening on close
      this.editDialog = !!val
    },
    // 3. เมื่อมีการอัปเดตข้อมูลสำเร็จ ให้ส่ง Event 'refresh-data' บอก Parent
    onUserUpdated() {
      this.$emit('refresh-data')
      this.successMessage = 'ອັບເດດສຳເລັດ.'
      this.successDialogVisible = true
    },
    openDeleteDialog(item) {
      this.itemToDelete = item
      this.dialogDelete = true
    },
    closeDeleteDialog() {
      this.dialogDelete = false
      this.itemToDelete = null
      this.superAdminPassword = ''
      this.deleteError = null
      this.showPassword = false
      this.resetDeleteUserStatus()
    },
    async deleteItemConfirm() {
      if (!this.superAdminPassword.trim()) {
        this.deleteError = 'ກະລຸນາໃສ່ລະຫັດຜ່ານ.'
        return
      }
      this.deleteError = null
      const result = await this.deleteUser({
        employee_id: this.itemToDelete.employee_id,
        employee_password: this.superAdminPassword
      })
      if (result.success) {
        this.closeDeleteDialog()
        // 4. เมื่อลบข้อมูลสำเร็จ ให้ส่ง Event 'refresh-data' บอก Parent
        this.$emit('refresh-data')
        this.successMessage = 'ລຶບສຳເລັດ.'
        this.successDialogVisible = true
      } else {
        this.deleteError = result.message
      }
    },
    openRefreshDialog(item) {
      this.userToRefresh = { ...item }
      this.refreshDialog = true
    }
  }
}
</script>

<style scoped>
.table-container { padding: 0px; }
.loading-state, .error-state {
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  height: 200px;
  gap: 1rem;
}
.table-wrapper { overflow-x: auto; border: 1px solid #ddd; border-radius: 4px; }
.odd-row { background-color: #fff; }
.even-row { background-color: #f8f8f8; }
</style>
