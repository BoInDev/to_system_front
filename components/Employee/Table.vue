<template>
  <div class="table-container">
    <v-simple-table class="table-responsive">
      <template v-slot:default>
        <thead>
          <tr style="background-color: #BCE2FB;">
            <th class="text-center header-text" style="min-width: 80px; position: sticky; top: 0; background-color: #BCE2FB; z-index: 1;">ລຳດັບ</th>
            <th class="text-center header-text" style="min-width: 200px; position: sticky; top: 0; background-color: #BCE2FB; z-index: 1;">ຊື່ ແລະ ນາມສະກຸນ</th>
            <th class="text-center header-text" style="min-width: 120px; position: sticky; top: 0; background-color: #BCE2FB; z-index: 1;">ຕຳແໜ່ງ</th>
            <th class="text-center header-text" style="min-width: 150px; position: sticky; top: 0; background-color: #BCE2FB; z-index: 1;">ຈັດການ</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(item, index) in paginatedDesserts"
            :key="item.id"
            :class="index % 2 === 0 ? 'odd-row' : 'even-row'"
          >
            <td class="text-center">{{ item.id }}</td>
            <td class="text-center">{{ item.name }}</td>
            <td class="text-center">{{ item.position }}</td>
            <td class="text-center">
              <!-- ເພີ່ມ @click event ເພື່ອເປີດຟອມແກ້ໄຂ -->
              <v-btn icon color="#0777C2" @click="openEditDialog(item)">
                <v-icon>mdi-pencil-outline</v-icon>
              </v-btn>
              <v-btn icon color="#CE2122" @click="openDeleteDialog(item)">
                <v-icon>mdi-delete</v-icon>
              </v-btn>
              <v-btn icon color="#6A6A6A">
                <v-icon>mdi-eye-outline</v-icon>
              </v-btn>
            </td>
          </tr>
        </tbody>
      </template>
    </v-simple-table>

    <!-- ການຄວບຄຸມໜ້າ Pagination -->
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
      <!-- ... (ໂຄດ Dialog ລຶບຂໍ້ມູນຄືເກົ່າ) ... -->
       <v-card class="pa-4 text-center">
        <v-card-text class="d-flex flex-column align-center pa-0 pt-6 mb-10">
          <div
            class="d-flex justify-center align-center mb-10"
            style="width: 100px; height: 100px; border-radius: 50%; border: 2px solid #F8BB86;"
          >
            <span style="font-size: 60px; color: #F8BB86; font-weight: bold; line-height: 1;">!</span>
          </div>
          <h3 class="dialog-title" style="font-size: 24px; font-weight: 500">ທ່ານຕ້ອງການລຶບແທ້ບໍ?</h3>
        </v-card-text>
        <v-card-actions class="justify-center mt-16 pa-0">
          <v-btn
            depressed
            large
            color="#E0E0E0"
            @click="closeDeleteDialog"
            class="cancel-button"
            style="width: 140px; height: 48px; margin-right: 8px;"
          >
            <span style="color: #4F4F4F; font-size: 16px; font-weight: bold;">ຍົກເລີກ</span>
          </v-btn>
          <v-btn
            depressed
            large
            color="#004D8C"
            dark
            @click="deleteItemConfirm"
            class="confirm-button"
            style="width: 140px; height: 48px; margin-left: 8px;"
          >
            <span style="font-size: 16px; font-weight: bold;">ຢືນຢັນ</span>
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- ເພີ່ມຟອມແກ້ໄຂຂໍ້ມູນເຂົ້າມາ -->
    <edit-user-form
      v-model="dialogEdit"
      :user="selectedUser"
      @save="handleSave"
    />
  </div>
</template>

<script>
// 1. Import EditUserForm component
import EditUserForm from '~/components/Employee/EditUserForm.vue'

export default {
  // ປະກາດ component ທີ່ຈະໃຊ້
  components: {
    EditUserForm
  },
  data() {
    return {
      page: 1,
      itemsPerPage: 8,
      dialogDelete: false,
      itemToDelete: null,

      // 2. ເພີ່ມ data properties ໃໝ່
      dialogEdit: false, // ຄວບຄຸມການສະແດງຟອມແກ້ໄຂ
      selectedUser: null, // ເກັບຂໍ້ມູນຜູ້ໃຊ້ທີ່ຖືກເລືອກ

      desserts: [
        { id: 1, name: 'ຈອນ ສັນ', position: 'Frontend' },
        { id: 2, name: 'ຕຸກກີ້', position: 'Backend' },
        { id: 3, name: 'ເພັດ', position: 'Frontend' },
        { id: 4, name: 'ເພັດ', position: 'Frontend' },
        { id: 5, name: 'ເພັດ', position: 'Frontend' },
        { id: 6, name: 'ເພັດ', position: 'Frontend' },
        { id: 7, name: 'ດອກທອງ', position: 'Frontend' },
        { id: 8, name: 'ດອກໄມ້', position: 'Frontend' },
        { id: 9, name: 'ວິໄລພອນ', position: 'Backend' },
        { id: 10, name: 'ສົມສີ', position: 'Frontend' },
        { id: 11, name: 'ກິ່ງກ້ານ', position: 'Backend' },
        { id: 12, name: 'ສຸກສະຫວັນ', position: 'Frontend' },
      ],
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
    // 3. ສ້າງ method ສຳລັບການແກ້ໄຂ
    openEditDialog(item) {
      this.selectedUser = { ...item } // ສ້າງ copy ຂອງ object ເພື່ອບໍ່ໃຫ້ແກ້ໄຂຂໍ້ມູນເດີມໂດຍກົງ
      this.dialogEdit = true
    },
    // 6. ສ້າງ method ສຳລັບການບັນທຶກ
    handleSave(updatedUser) {
      const index = this.desserts.findIndex(user => user.id === updatedUser.id)
      if (index !== -1) {
        // ໃຊ້ $set ເພື່ອໃຫ້ Vue ສາມາດກວດຈັບການປ່ຽນແປງໃນ array ໄດ້
        this.$set(this.desserts, index, updatedUser)
      }
      this.dialogEdit = false // ປິດ Dialog ຫຼັງຈາກບັນທຶກ
    },

    // --- Methods ເດີມສຳລັບການລຶບ ---
    openDeleteDialog(item) {
      this.itemToDelete = item
      this.dialogDelete = true
    },
    closeDeleteDialog() {
      this.dialogDelete = false
      this.$nextTick(() => {
        this.itemToDelete = null
      })
    },
    deleteItemConfirm() {
      const index = this.desserts.findIndex(d => d.id === this.itemToDelete.id)
      if (index > -1) {
        this.desserts.splice(index, 1)
      }
      this.closeDeleteDialog()
    }
  }
}
</script>

<style scoped>
/* ກອງຕາຕະລາງຫລັກ */
.table-container {
  position: relative;
  border: 1px solid #EAEAEA;
  border-radius: 8px;
  background-color: #fff;
  width: 100%;
  box-shadow: 0 4px 8px rgba(0,0,0,0.05);
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  max-height: 70vh;
}

.v-data-table {
  overflow: visible !important;
}

@media (max-width: 600px) {
  .table-container {
    max-height: calc(100vh - 200px);
    -webkit-overflow-scrolling: touch;
  }
}

@media (max-width: 600px) {
  .table-container {
    overflow-x: auto;
    -webkit-overflow-scrolling: touch; /* ทำให้การเลื่อนในมือถือลื่นขึ้น */
  }

  /* กำหนดความกว้างขั้นต่ำของตาราง */
  ::v-deep .v-data-table {
    min-width: 600px;
  }

  /* ทำให้คอลัมน์ "จัดการ" อยู่กับที่ */
  ::v-deep thead th:last-child,
  ::v-deep tbody td:last-child {
    position: sticky;
    right: 0;
    background-color: inherit;
    z-index: 1;
  }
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
}

/* ຈັດຂໍ້ຄວາມຊິດຊ້າຍ */
::v-deep .text-left {
  text-align: left !important;
  padding-left: 16px !important;
}

/* ຕຳແໜ່ງ Pagination */
.pagination-wrapper {
  position: static;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 16px 0;
  background-color: #fff;
  border-top: 1px solid #EAEAEA;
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
}

::v-deep .v-pagination__navigation {
  box-shadow: none !important;
  border: 1px solid #E0E0E0;
  background-color: #fff !important;
  margin: 0 4px;
}

@media (max-width: 600px) {
  ::v-deep .v-pagination__item,
  ::v-deep .v-pagination__navigation {
    margin: 0 2px;
  }

  .pagination-wrapper {
    padding: 12px 0;
  }
}/* ສະໄຕລ໌ Dialog */
.dialog-title {
  font-size: 1.25rem !important;
  font-weight: bold;
  color: #303030;
}

.v-card__actions {
  padding: 0;
}

.v-card__actions .v-btn {
  min-width: 120px;
  font-weight: bold;
  text-transform: none;
}

.cancel-button {
  color: #333333 !important;
}
</style>
