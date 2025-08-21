<!-- componenets/Table/index.vue -->
<template>
  <div class="table-container">
    <v-simple-table class="table-responsive">
      <template v-slot:default>
        <thead>
          <tr style="background-color: #BCE2FB;">
            <th class="text-center header-text">ລຳດັບ</th>
            <th class="text-center header-text">ເບີໂທລະສັບ</th>
            <th class="text-center header-text">ຊື່ ແລະ ນາມສະກຸນ</th>
            <th class="text-center header-text">ຕຳແໜ່ງ</th>
            <th class="text-center header-text">ສະຖານະ</th>
            <th class="text-center header-text">ຈັດການ</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(item, index) in paginatedDesserts"
            :key="item.id"
            :class="index % 2 === 0 ? 'odd-row' : 'even-row'"
          >
            <td class="text-center">{{ item.id }}</td>
            <td class="text-center">{{ item.phone }}</td>
            <td class="text-center">{{ item.fullname }}</td>
            <td class="text-center">{{ item.position }}</td>
            <td class="text-center">{{ item.status }}</td>
            <td class="text-center">
              <!-- ✏️ ปุ่มแก้ไข -->
              <v-btn icon color="#0777C2" @click="openEditDialog(item)">
                <v-icon>mdi-pencil-outline</v-icon>
              </v-btn>
              <!-- 🗑️ ปุ่มลบ -->
              <v-btn icon color="#CE2122" @click="openDeleteDialog(item)">
                <v-icon>mdi-delete</v-icon>
              </v-btn>
              <!-- ✅ ADDED: ເພີ່ມ @click handler ໃສ່ປຸ່ມ reset password -->
              <v-btn icon color="#6A6A6A" @click="openRefreshDialog(item)">
                <v-icon>mdi-lock-reset</v-icon>
              </v-btn>
            </td>
          </tr>
        </tbody>
      </template>
    </v-simple-table>

    <!-- Pagination -->
    <div class="pagination-wrapper">
      <v-pagination
        v-model="page"
        :length="totalPages"
        :total-visible="$vuetify.breakpoint.smAndDown ? 5 : 7"
        class="custom-pagination"
      ></v-pagination>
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
      page: 1,
      itemsPerPage: 8,
      dialogDelete: false,
      editDialog: false,
      itemToDelete: null,
      selectedUser: null,
      // ✅ ADDED: 3. ເພີ່ມ state ສໍາລັບ Refresh dialog
      refreshDialog: false, // state ເປີດ/ປິດ dialog ປ່ຽນລະຫັດ
      userToRefresh: null, // user ທີ່ເລືອກມາປ່ຽນລະຫັດ
      desserts: [
        { id: 1, phone: '020-12345678', fullname: 'ຈອນ ສັນ', position: 'Frontend', status: 'Active' },
        { id: 2, phone: '020-87654321', fullname: 'ຕຸກກີ້', position: 'Backend', status: 'Inactive' },
        { id: 3, phone: '020-11112222', fullname: 'ເພັດ', position: 'Frontend', status: 'Active' },
        // ...
      ]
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
