<template>
  <div class="table-container">
    <!-- ✅ ADDED: แสดงสถานะ Loading -->
    <div v-if="$fetchState.pending" class="loading-state">
      <p>ກຳລັງໂຫຼດຂໍ້ມູນ...</p>
      <v-progress-circular indeterminate color="primary"></v-progress-circular>
    </div>
<!-- ✅ ADDED: แสดงข้อผิดพลาด -->
<div v-else-if="$fetchState.error" class="error-state">
  <p>ເກີດຂໍ້ຜິດພາດໃນການໂຫຼດຂໍ້ມູນ: {{ $fetchState.error.message }}</p>
  <v-btn @click="$fetch">ລອງใหມ່</v-btn>
</div>

<!-- ✅ CHANGED: แสดงตารางเมื่อโหลดข้อมูลสำเร็จ -->
<div v-else>
  <v-simple-table class="table-responsive">
    <template v-slot:default>
      <thead>
        <tr style="background-color: #BCE2FB;">
          <!-- ✅ CHANGED: ปรับ Header ให้ตรงกับข้อมูลจาก API -->
          <th class="text-center header-text">ລຳດັບ</th>
          <th class="text-center header-text">ເບີໂທລະສັບ</th>
          <th class="text-center header-text">ຊື່ ແລະ ນາມສະກຸນ</th>
          <th class="text-center header-text">ຕຳແໜ່ງ</th>
          <th class="text-center header-text">ສະຖານະ</th> <!-- หมายเหตุ: คอลัมน์นี้ไม่มีใน Query เราจะจัดการมัน -->
          <th class="text-center header-text">ຈັດການ</th>
        </tr>
      </thead>
      <tbody>
        <!-- ✅ CHANGED: วนลูปจาก paginatedDesserts เหมือนเดิม แต่ข้อมูลข้างในมาจาก API -->
        <tr
          v-for="(item, index) in paginatedDesserts"
          :key="item.id"
          :class="index % 2 === 0 ? 'odd-row' : 'even-row'"
        >
          <!-- ✅ CHANGED: ปรับ Field ให้ตรงกับ API -->
          <td class="text-center">{{ (page - 1) * itemsPerPage + index + 1 }}</td>
          <td class="text-center">{{ item.phone_number }}</td>
          <td class="text-center">{{ item.full_name }}</td>
          <td class="text-center">{{ item.role_name }}</td>
          <td class="text-center">{{ item.status || 'Active' }}</td> <!-- แสดงค่า default ถ้าไม่มี status ใน API -->
          <td class="text-center">
            <v-btn icon color="#0777C2" @click="openEditDialog(item)">
              <v-icon>mdi-pencil-outline</v-icon>
            </v-btn>
            <v-btn icon color="#CE2122" @click="openDeleteDialog(item)">
              <v-icon>mdi-delete</v-icon>
            </v-btn>
            <v-btn icon color="#6A6A6A" @click="openRefreshDialog(item)">
              <v-icon>mdi-lock-reset</v-icon>
            </v-btn>
          </td>
        </tr>
      </tbody>
    </template>
  </v-simple-table>

  <!-- Pagination (ไม่เปลี่ยนแปลง) -->
  <div class="pagination-wrapper">
    <v-pagination
      v-model="page"
      :length="totalPages"
      :total-visible="$vuetify.breakpoint.smAndDown ? 5 : 7"
      class="custom-pagination"
    ></v-pagination>
  </div>
</div>

<!-- Dialog ຢືນຢັນການລຶບ -->
<v-dialog v-model="dialogDelete" max-width="478px" persistent>
  <!-- ... (code ຄືເກົ່າ) ... -->
</v-dialog>

<!-- 📝 Dialog EditUserForm -->
<EditUserForm
  v-model="editDialog"
  :value="editDialog"
  @save="updateUser"
  ref="editForm"
/>

<!-- ✅ ADDED: ເພີ່ມ Refresh component ເຂົ້າมาใน template -->
<RefreshPasswordForm
  v-model="refreshDialog"
  :user="userToRefresh"
/>
  </div>
</template>
<script>
import EditUserForm from "@/components/ManageUsers/EditUserForm.vue"
// ✅ ADDED: 1. Import Refresh component
import RefreshPasswordForm from "@/components/ManageUsers/Refresh.vue"

export default {
  // ✅ ADDED: 2. ລົງທະບຽນ component
  components: { EditUserForm, RefreshPasswordForm },
  data() {
    return {
      // ✅ CHANGED: เริ่มต้น desserts เป็น array ว่าง
      desserts: [],
      page: 1,
      itemsPerPage: 8,
      dialogDelete: false,
      editDialog: false,
      itemToDelete: null,
      selectedUser: null,
      refreshDialog: false,
      userToRefresh: null,
    }
  },
  async fetch() {
    try {
      // ใช้ $get ซึ่งจะ return body ของ response โดยตรง
      const responseData = await this.$axios.$post('/api/getAll/employee'); // หรือ /api/employee ตามที่คุณเรียก

      console.log('API Response Received:', responseData); // ยังคงเก็บไว้เพื่อดีบักได้

      // ✅ CHANGED: เปลี่ยนจาก responseData.data เป็น responseData.message
      if (responseData && responseData.success && Array.isArray(responseData.message)) {

        // ✅ CHANGED: เปลี่ยนจาก responseData.data.map เป็น responseData.message.map
        this.desserts = responseData.message.map((user, index) => ({
          ...user,
          // เพิ่ม id ที่ไม่ซ้ำกันสำหรับ v-for :key
          // ถ้ามี user_id หรือ employee_id จาก DB ให้ใช้ค่านั้นแทน
          id: user.employee_id || user.id || `${user.phone_number}-${index}`
        }));

        console.log('Processed Desserts:', this.desserts); // ตรวจสอบข้อมูลหลังแปลง

      } else {
        console.warn('API response is not in the expected format or message is not an array.');
        this.desserts = []; // ถ้าข้อมูลผิดรูปแบบ ให้เป็นค่าว่าง
      }
    } catch (error) {
      console.error("Error fetching users:", error);
      this.desserts = []; // กรณีเกิด error ให้เป็นค่าว่าง
    }
  },
  computed: {
    totalPages() {
      return Math.ceil(this.desserts.length / this.itemsPerPage)
    },
    paginatedDesserts() {
      const start = (this.page - 1) * this.itemsPerPage
      const end = start + this.itemsPerPage
      return this.desserts.slice(start, end)
    }
  },
  methods: {
    // ✅ ADDED: 4. ສ້າງ method ເພື່ອເປີດ Refresh dialog
    openRefreshDialog(item) {
      this.userToRefresh = { ...item }; // ສຳເນົາข้อมูล user ໄວ້
      this.refreshDialog = true; // ສັ່ງເປີດ dialog
    },

    openEditDialog(item) {
      this.selectedUser = { ...item }
      this.editDialog = true
      this.$nextTick(() => {
        this.$refs.editForm.user = { ...item }
      });
    },
    updateUser(updatedUser) {
      const index = this.desserts.findIndex(d => d.id === updatedUser.id)
      if (index > -1) {
        this.desserts.splice(index, 1, updatedUser)
      }
      this.editDialog = false;
      this.selectedUser = null;
    },
    openDeleteDialog(item) {
      this.itemToDelete = item
      this.dialogDelete = true
    },
    closeDeleteDialog() {
      this.dialogDelete = false
      this.$nextTick(() => { this.itemToDelete = null })
    },
    deleteItemConfirm() {
      const index = this.desserts.findIndex(d => d.id === this.itemToDelete.id)
      if (index > -1) {
        this.desserts.splice(index, 1)
      }
      this.closeDeleteDialog()
    },
  }
}
</script>
