<template>
  <v-simple-table
    fixed-header
    height="300px"
  >
    <template v-slot:default>
      <thead>
        <tr>
          <th class="text-center">
            ລຳດັບ
          </th>
          <th class="text-center">
            ຊື່ ແລະ ນານສະກຸນ
          </th>
          <th class="text-center">
            ຕຳແໜ່ງ
          </th>
          <th class="text-center">
            ຈັດການ
          </th>
        </tr>
      </thead>
      <tbody>
        <!-- -------------------------------------------------- -->
        <tr
          v-for="item in desserts"
          :key="item.id"
        >
          <td class="text-center">{{ item.id }}</td>
          <td class="text-center">{{ item.name }}</td>
          <td class="text-center">{{ item.position }}</td>
          <td class="text-center">
       <!-- ------------------------------------------------ -->
            <v-btn icon color="#0777C2">
              <v-icon>mdi-pencil-outline</v-icon>
            </v-btn>
            <v-btn icon color="#CE2122">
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
</template>

<script>
export default {
  // 3. เพิ่มข้อมูลตัวอย่างเพื่อให้ v-for ทำงาน
  data() {
    return {
      desserts: [
        {
          id: 1,
          name: 'ທ້າວ ສົມຊາຍ ໄຊຍະວົງ',
          position: 'ນັກພັດທະນາ',
        },
        {
          id: 2,
          name: 'ນາງ ຄຳຫຼ້າ ພົມມະຈັນ',
          position: 'ຜູ້ຈັດການໂຄງການ',
        },
        {
          id: 3,
          name: 'ທ້າວ ບຸນມີ ແກ້ວມະນີ',
          position: 'ນັກອອກແບບ',
        },
        {
          id: 4,
          name: 'ນາງ ສຸດໃຈ ວົງດາລາ',
          position: 'ນັກວິເຄາະລະບົບ',
        },
        {
          id: 5,
          name: 'ທ້າວ ສົມສັກ ປານີວົງ',
          position: 'ນັກທົດສອບລະບົບ',
        },
      ],
    }
  },
}
</script>

<style>
/* สามารถเพิ่ม CSS ที่นี่ได้หากต้องการ */
</style>
