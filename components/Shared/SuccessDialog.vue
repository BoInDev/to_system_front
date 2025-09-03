<template>
  <v-dialog
    :value="value"
    @input="close"
    max-width="400px"
    persistent
    transition="dialog-bottom-transition"
  >
    <v-card class="rounded-lg elevation-12">
      <v-card-text class="text-center py-8 px-6">
        <v-icon size="72" color="success" class="mb-4">
          mdi-check-circle-outline
        </v-icon>
        <h3 class="text-h5 font-weight-medium mb-2">ສຳເລັດ</h3>
        <p class="text-subtitle-1">{{ message }}</p>
      </v-card-text>

      <v-card-actions class="justify-center pb-6">
        <v-btn
          color="success"
          dark
          rounded
          large
          @click="close"
        >
          ປິດ
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  name: 'SuccessDialog',
  props: {
    value: {
      type: Boolean,
      required: true,
    },
    message: {
      type: String,
      default: 'ການດຳເນີນການສຳເລັດແລ້ວ.',
    },
  },
  methods: {
    close() {
      this.$emit('input', false); // ใช้ v-model
    },
  },
};
</script>

<style scoped>
/* เพิ่ม animation fade-in ของข้อความ (optional) */
.v-card-text p {
  transition: opacity 0.3s ease;
}
</style>
  