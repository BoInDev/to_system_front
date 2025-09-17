<!-- components/Employee/Table.vue -->
<template>
  <div class="table-container">
    <!-- 1. เปลี่ยนการเช็ค Loading มาใช้ prop 'loading' -->
    <div v-if="loading" class="status-overlay">
      <v-progress-circular indeterminate color="#004D8C" size="64" />
      <p class="mt-4 grey--text">ກຳລັງໂຫຼດຂໍ້ມູນ...</p>
    </div>

    <!-- Table Content (เมื่อโหลดเสร็จ) -->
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
          <tr v-if="paginatedItems.length === 0">
            <td colspan="10" class="text-center py-6">
              <v-icon large color="grey lighten-1">mdi-database-off-outline</v-icon>
              <p class="mt-2 grey--text text--darken-1">ບໍ່ພົບຂໍ້ມູນພະນັກງານ</p>
            </td>
          </tr>
          <!-- Data Rows -->
          <!-- 3. เปลี่ยน v-for ให้วนลูปจาก computed property 'paginatedItems' -->
          <tr v-for="(item, index) in paginatedItems" :key="item.id" :class="index % 2 === 0 ? 'odd-row' : 'even-row'">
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

    <!-- Dialogs -->
    <EditUserForm v-model="editDialog" :edited-user="selectedUser" @user-updated="onUserUpdated" />
    <RefreshPasswordForm v-model="refreshDialog" :user="userToRefresh" />
    <SuccessDialog v-model="successDialogVisible" :message="successMessage" />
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
import EditUserForm from "@/components/Employee/EditUserForm.vue"
import RefreshPasswordForm from "@/components/ManageUsers/Refresh.vue"
import SuccessDialog from '@/components/Shared/SuccessDialog.vue'

export default {
  name: 'EmployeeTable',
  components: { EditUserForm, RefreshPasswordForm, SuccessDialog },
  // 2. รับ props จาก parent component
  props: {
    items: {
      type: Array,
      required: true,
      default: () => []
    },
    loading: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      user: null, page: 1, itemsPerPage: 8, dialogDelete: false,
      editDialog: false, refreshDialog: false, itemToDelete: null, selectedUser: null,
      userToRefresh: null, superAdminPassword: '', showPassword: false, deleteError: null,
      successDialogVisible: false, successMessage: '',
    }
  },
  // ลบ $fetch, fetchOnServer, watch ออกทั้งหมด
  mounted() {
    if (process.client) {
      const userData = localStorage.getItem('user')
      if (userData) this.user = JSON.parse(userData)
    }
  },
  computed: {
    ...mapGetters('authUser', ['deleteUserStatus']),
    // 4. เปลี่ยน computed properties ให้คำนวณจาก prop 'items' แทน
    totalPages() { return Math.ceil(this.items.length / this.itemsPerPage) },
    paginatedItems() { return this.items.slice((this.page - 1) * this.itemsPerPage, this.page * this.itemsPerPage) },
    isDeleting() { return this.deleteUserStatus === 'loading' }
  },
  methods: {
    ...mapActions('authUser', ['deleteUser', 'resetDeleteUserStatus']),
    openEditDialog(item) { this.selectedUser = { ...item }; this.editDialog = true },

    // 5. เมื่ออัปเดตสำเร็จ ให้ emit event บอก parent ให้โหลดข้อมูลใหม่
    onUserUpdated() {
      this.$emit('refresh-data'); // บอกให้ parent โหลดข้อมูลใหม่
      this.successMessage = 'ອັບເດດສຳເລັດ';
      this.successDialogVisible = true;
    },

    openDeleteDialog(item) { this.itemToDelete = item; this.dialogDelete = true },
    closeDeleteDialog() {
      this.dialogDelete = false; this.itemToDelete = null; this.superAdminPassword = '';
      this.deleteError = null; this.showPassword = false; this.resetDeleteUserStatus();
    },

    // 6. เมื่อลบสำเร็จ ให้ emit event บอก parent ให้โหลดข้อมูลใหม่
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
.table-container {
  position: relative;
  border: 1px solid #EAEAEA;
  border-radius: 8px;
  background: #fff;
  width: 100%;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  overflow-x: auto; /* ✅ ให้ scroll ซ้าย-ขวาได้ */
  overflow-y: auto;
  max-height: 75vh;
}

/* ✅ Table responsive */
.table-responsive {
  min-width: 900px; /* ป้องกัน column บีบจนอ่านไม่ออก */
}

.status-overlay {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 400px;
  width: 100%;
}

.odd-row {
  background: #fff;
}
.even-row {
  background: #F5FAFE;
}

.v-simple-table tbody tr:hover {
  background: #E1F0FD !important;
}

/* ✅ ปรับ responsive ตามขนาดจอ */
@media (max-width: 1024px) {
  .table-container {
    max-height: 70vh;
  }
  th, td {
    font-size: 14px !important;
    padding: 6px !important;
  }
}

@media (max-width: 768px) {
  .table-container {
    max-height: 65vh;
  }
  th, td {
    font-size: 13px !important;
    padding: 5px !important;
  }
}

@media (max-width: 480px) {
  .table-container {
    max-height: none;
  }
  .table-responsive {
    min-width: 700px;
  }
  th, td {
    font-size: 12px !important;
    padding: 4px !important;
  }
}
</style>

