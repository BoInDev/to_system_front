<!-- componenets/Table/index.vue -->
<template>
  <div class="table-container">
    <v-simple-table>
      <template v-slot:default>
        <thead>
          <tr style="background-color: #BCE2FB;">
            <th class="text-center header-text">ລຳດັບ</th>
            <th class="text-center header-text">ຊື່ ແລະ ນາມສະກຸນ</th>
            <th class="text-center header-text">ຕຳແໜ່ງ</th>
            <th class="text-center header-text">ຈັດການ</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(item, index) in desserts"
            :key="item.id"
            :class="index % 2 === 0 ? 'odd-row' : 'even-row'"
          >
            <td class="text-center">{{ item.id }}</td>
            <td class="text-center">{{ item.name }}</td>
            <td class="text-center">{{ item.position }}</td>
            <td class="text-center">
              <v-btn icon color="#0777C2">
                <v-icon>mdi-pencil-outline</v-icon>
              </v-btn>
              <!-- ເພີ່ມ: @click ເພື່ອເປີດ Dialog ຢືນຢັນການລຶບ -->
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
        :length="5"
        :total-visible="7"
      ></v-pagination>
    </div>

    <!-- Dialog ຢືນຢັນການລຶບ -->
    <v-dialog v-model="dialogDelete" max-width="478px" persistent>
      <v-card class="pa-4 text-center">
        <v-card-text class="d-flex flex-column align-center pa-0 pt-6 mb-10">
          <!-- ໄອຄອນເຕືອນ -->
          <div
            class="d-flex justify-center align-center mb-10"
            style="width: 100px; height: 100px; border-radius: 50%; border: 2px solid #F8BB86;"
          >
            <span style="font-size: 60px; color: #F8BB86; font-weight: bold; line-height: 1;">!</span>
          </div>
          <h3 class="dialog-title" style="font-size: 24px; font-weight: 500">ທ່ານຕ້ອງການລຶບແທ້ບໍ?</h3>
        </v-card-text>
        <v-card-actions class="justify-center mt-6 pa-0">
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
  </div>
</template>

<script>
export default {
  data() {
    return {
      page: 1,
      dialogDelete: false, // ສະຖານະເປີດ/ປິດ Dialog
      itemToDelete: null, // ຂໍ້ມູນລາຍການທີ່ຈະລຶບ
      desserts: [
        { id: 1, name: 'ຈອນ ສັນ', position: 'Frontend' },
        { id: 2, name: 'ຕຸກກີ້', position: 'Backend' },
        { id: 3, name: 'ເພັດ', position: 'Frontend' },
        { id: 4, name: 'ເພັດ', position: 'Frontend' },
        { id: 5, name: 'ເພັດ', position: 'Frontend' },
        { id: 6, name: 'ເພັດ', position: 'Frontend' },
      ],
    }
  },
  methods: {
    // ເປີດ Dialog ແລະ ເກັບຂໍ້ມູນທີ່ຈະລຶບ
    openDeleteDialog(item) {
      this.itemToDelete = item
      this.dialogDelete = true
    },
    // ປິດ Dialog
    closeDeleteDialog() {
      this.dialogDelete = false
      this.$nextTick(() => {
        this.itemToDelete = null
      })
    },
    // ຢືນຢັນການລຶບ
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
  overflow: hidden;
  background-color: #fff;
  height: 752px;
  width: 100%;
  box-shadow: 0 4px 8px rgba(0,0,0,0.05);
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
  position: absolute;
  bottom: 20px;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  padding: 12px 0;
}

/* ສະໄຕລ໌ Dialog */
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
