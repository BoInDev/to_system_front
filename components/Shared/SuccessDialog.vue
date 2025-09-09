<template>
  <v-dialog
    v-model="model"
    max-width="400px"
    persistent
    transition="dialog-bottom-transition"
  >
    <v-card class="rounded-lg elevation-12 text-center py-8 px-6">
      <v-icon size="72" color="success" class="mb-4">
        mdi-check-circle-outline
      </v-icon>

      <h3 class="text-h5 font-weight-medium mb-2">ສຳເລັດ</h3>
      <p class="text-subtitle-1">{{ message }}</p>

      <v-card-actions class="justify-center mt-6">
        <v-btn color="success" dark rounded large @click="model = false">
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
  computed: {
    model: {
      get() {
        return this.value;
      },
      set(val) {
        this.$emit('input', val);
      },
    },
  },
};
</script>
