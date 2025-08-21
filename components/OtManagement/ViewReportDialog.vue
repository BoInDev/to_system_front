<template>
  <v-dialog :value="value" @input="$emit('input', $event)" max-width="600px">
    <v-card v-if="logData">
      <v-card-title class="text-h6 font-weight-light">
        ລາຍລະອຽດບັນທຶກ App InseeHub
        <v-spacer></v-spacer>
        <v-btn icon @click="$emit('input', false)">
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </v-card-title>
      <v-divider></v-divider>

      <v-card-text class="pt-4">
        <div class="mb-3">
          <span class="font-weight-bold">ປະເພດລາຍງານ:</span>
          <!-- [MODIFIED] ປ່ຽນຈາກ logData.logType ມາເປັນ displayLogType -->
          <span class="ml-2">{{ displayLogType }}</span>
        </div>

        <div class="mb-3" v-if="Object.keys(filteredNotes).length > 0">
          <p class="font-weight-bold mb-1">ບັນທຶກ:</p>
          <div class="pl-4">
            <div v-for="(note, bank) in filteredNotes" :key="bank" class="mb-1">
              <span class="font-weight-medium primary--text">{{ bank }}:</span>
              <span class="ml-2">{{ note }}</span>
            </div>
          </div>
        </div>

        <v-divider class="my-3"></v-divider>

        <div>
          <span class="font-weight-bold">ຜູ້ສ້າງ:</span>
          <span class="ml-2">{{ logData.creator }}</span>
        </div>
        <div>
          <span class="font-weight-bold">ວັນທີ:</span>
          <span class="ml-2">{{ formattedTimestamp }}</span>
        </div>
      </v-card-text>

      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="grey" text @click="$emit('input', false)">
          ປິດ
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  name: 'ViewReportDialog',
  props: {
    value: {
      type: Boolean,
      required: true,
    },
    logData: {
      type: Object,
      default: () => null,
    },
  },
  computed: {
    formattedTimestamp() {
      if (!this.logData || !this.logData.createdAt) {
        return 'N/A';
      }
      const date = new Date(this.logData.createdAt);
      return date.toLocaleString('en-GB').replace(',', '');
    },

    filteredNotes() {
      if (!this.logData || !this.logData.notes) {
        return {};
      }
      const entries = Object.entries(this.logData.notes);
      const filteredEntries = entries.filter(([key, value]) => {
        return value && value.trim() !== '';
      });
      return Object.fromEntries(filteredEntries);
    },

    // [ADDED] ເພີ່ມ computed property ນີ້ເພື່ອແປງຄ່າ logType
    displayLogType() {
      if (!this.logData || !this.logData.logType) {
        return 'ບໍ່ລະບຸ'; // ຄ່າ default ຖ້າບໍ່ມີຂໍ້ມູນ
      }
      switch (this.logData.logType) {
        case 'type_a':
          return 'ສະຫຼະ 6 ໂຕ';
        case 'type_b':
          return 'ຫວຍລາສີ';
        default:
          // ກໍລະນີມີ type ອື່ນໆທີ່ບໍ່ຮູ້ຈັກ, ໃຫ້ສະແດງຄ່າເດີມ
          return this.logData.logType;
      }
    },
  },
};
</script>

<style scoped>
/* Optional: Add some styles if needed */
</style>
