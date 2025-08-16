<template>
  <v-dialog v-model="show" persistent max-width="500px">
    <v-card>
      <v-card-title class="text-h6 font-weight-regular justify-space-between">
        <span>{{ title }}</span>
        <v-avatar color="primary" size="24">
          <v-icon small color="white">mdi-bank</v-icon>
        </v-avatar>
      </v-card-title>
      <v-card-text class="pt-4">
        <v-form>
          <v-radio-group v-model="reportData.type" row hide-details class="mb-4">
            <v-radio label="ດ້ວຍ 6 ໂຕ" value="ດ້ວຍ 6 ໂຕ"></v-radio>
            <v-radio label="ດ້ວຍອາສາ" value="ດ້ວຍອາສາ"></v-radio>
          </v-radio-group>

          <div class="form-scroll-container">
            <v-text-field
              v-for="bank in banks"
              :key="bank.key"
              :label="bank.name"
              v-model="reportData[bank.key]"
              outlined
              dense
              class="mb-3"
              hide-details="auto"
              placeholder="ຂຽນລາຍລະອຽດວຽກທີ່ເຮັດ"
            ></v-text-field>
          </div>
        </v-form>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn text @click="close">
          ຍົກເລີກ
        </v-btn>
        <v-btn color="primary" depressed @click="save">
          ບັນທຶກ
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  name: 'AddReportDialog',
  props: {
    value: {
      type: Boolean,
      required: true,
    },
    day: {
      type: Object,
      default: null,
    },
  },
  data() {
    return {
      reportData: {
        type: 'ດ້ວຍ 6 ໂຕ',
        bcel: '',
        ldb: '',
        apb: '',
        jdb: '',
        stb: '',
        lvb: '',
        ib: '',
        m_money: '',
        u_money: '',
      },
      banks: [
        { name: 'BCEL', key: 'bcel' },
        { name: 'LDB', key: 'ldb' },
        { name: 'APB', key: 'apb' },
        { name: 'JDB', key: 'jdb' },
        { name: 'STB', key: 'stb' },
        { name: 'LVB', key: 'lvb' },
        { name: 'IB', key: 'ib' },
        { name: 'M-money', key: 'm_money' },
        { name: 'U-money', key: 'u_money' },
      ],
    }
  },
  computed: {
    show: {
      get() {
        return this.value
      },
      set(val) {
        this.$emit('input', val)
      },
    },
    title() {
      // Corrected title from "เพิ่มบันทึก App InseeHub" to Lao
      return 'ເພີ່ມບັນທຶກ App InseeHub'
    },
  },
  methods: {
    close() {
      this.resetForm()
      this.show = false
    },
    save() {
      // Emit the data to the parent component
      this.$emit('save-report', this.reportData)
      this.close()
    },
    resetForm() {
      // Reset the form to its initial state for the next use
      this.reportData = {
        type: 'ດ້ວຍ 6 ໂຕ',
        bcel: '',
        ldb: '',
        apb: '',
        jdb: '',
        stb: '',
        lvb: '',
        ib: '',
        m_money: '',
        u_money: '',
      }
    },
  },
}
</script>

<style scoped>
.form-scroll-container {
  max-height: 50vh;
  overflow-y: auto;
  padding-right: 8px; /* Add some padding for the scrollbar */
}
</style>
