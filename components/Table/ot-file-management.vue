<!-- components/Table/ot-file-management.vue (ฉบับแก้ไขข้อมูล) -->
<template>
  <div class="table-card-container">
    <v-simple-table>
      <template v-slot:default>
        <thead>
          <tr>
            <th class="text-center header-text">ລຳດັບ</th>
            <th class="text-left header-text">ຊື່ ແລະ ນາມສະກຸນ</th>
            <th class="text-left header-text">ຕຳແໜ່ງ</th>
            <th class="text-center header-text">ຈຳນວນຊົ່ວໂມງໂອທີ</th>
            <th class="text-center header-text">ຈັດການ</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in reportData" :key="item.id">
            <td class="text-center body-text">{{ item.no }}</td>
            <td class="text-left body-text">{{ item.name }}</td>
            <td class="text-left body-text">{{ item.position }}</td>
            <td class="text-center body-text">{{ item.hours }}</td>
            <td class="text-center">
              <v-btn icon color="#2196F3" @click="emitPrintEvent(item)">
                <v-icon>mdi-printer</v-icon>
              </v-btn>
            </td>
          </tr>
        </tbody>
      </template>
    </v-simple-table>

    <div class="pagination-wrapper">
      <v-pagination
        v-model="page"
        :length="5"
        :total-visible="7"
        color="#0D47A1"
      ></v-pagination>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      page: 1,
      // === ส่วนที่แก้ไข: เพิ่ม ot_records เข้าไปในข้อมูล ===
      reportData: [
        {
          id: 1, no: 1, name: 'phet', position: 'frontend', hours: 3, department: 'ພັດທະນາເວັບ',
          ot_records: [
            { date: 'ຈັນ', time_range: '18:00 - 19:00', hours: 1, full_date: '01/07/2025' },
            { date: 'ອັງຄານ', time_range: '18:00 - 20:00', hours: 2, full_date: '02/07/2025' }
          ]
        },
        {
          id: 2, no: 2, name: 'tukky', position: 'backend', hours: 3, department: 'ພັດທະນາລະບົບ',
          ot_records: [
            { date: 'ພຸດ', time_range: '18:30 - 21:30', hours: 3, full_date: '03/07/2025' }
          ]
        },
        {
          id: 3, no: 3, name: 'somboun', position: 'frontend', hours: 5, department: 'ພັດທະນາເວັບ',
          ot_records: [
            { date: 'ສຸກ', time_range: '18:00 - 21:00', hours: 3, full_date: '05/07/2025' },
            { date: 'ເສົາ', time_range: '09:00 - 11:00', hours: 2, full_date: '06/07/2025' }
          ]
        },
        {
          id: 4, no: 4, name: 'vilay', position: 'backend', hours: 2, department: 'ພັດທະນາລະບົບ',
          ot_records: [] // คนนี้ไม่มีรายการ OT
        },
      ],
      // =======================================================
    }
  },
  methods: {
    emitPrintEvent(item) {
      this.$emit('print-item', item);
    }
  }
}
</script>

<style scoped>
/* สไตล์เหมือนเดิม ไม่ต้องแก้ไข */
.table-card-container{position:relative;background-color:#fff;border-radius:12px;box-shadow:0 4px 25px rgba(0,0,0,.07);padding:8px;padding-bottom:80px;overflow:hidden}thead tr{background-color:#E3F2FD}.header-text{color:#003D6E!important;font-size:.9rem!important;font-weight:600!important;padding:16px!important}tbody tr:hover{background-color:#F5FAFF!important}.body-text{font-size:.95rem;color:#4A4A4A;padding:18px 16px!important}tbody tr{border-bottom:1px solid #EFF2F5}tbody tr:last-child{border-bottom:none}.pagination-wrapper{position:absolute;bottom:0;left:0;right:0;display:flex;justify-content:center;padding:24px 0;background-color:#fff;border-top:1px solid #EFF2F5}:deep(.v-pagination__item--active){background-color:#0D47A1!important;color:#fff;border-radius:8px;box-shadow:0 4px 12px rgba(13,71,161,.3)}:deep(.v-pagination__item){border-radius:8px}
</style>
