components/PageHeader.vue (ฉบับปรับดีไซน์)
<template>
  <div   class="header-controls ">
    <!-- 1. ปรับสไตล์ v-select -->
    <v-select
      :items="months"
      v-model="proxyValue"
      :item-text="itemText"
      :item-value="itemValue"
      :return-object="false"
      label="ເດືອນປັດຈຸບັນ"
      outlined
      dense
      hide-details
      class="month-select"
      background-color="white"
    ></v-select>

    <!-- 2. ปรับสไตล์ v-btn -->
    <v-btn
      color="#0D47A1"
      dark
      depressed
      height="40"
      @click="$emit('print-preview-clicked')"
      class="print-button"
    >
      <v-icon left>mdi-printer</v-icon>
      Print
    </v-btn>
  </div>
  </template>

<script>
export default {
  name: 'PageHeader',
  props: {
    months: {
      type: Array,
      required: true,
      default: () => []
    },
    // Vue 3 v-model
    modelValue: {
      type: [Number, String],
      default: undefined
    },
    // Vue 2 v-model
    value: {
      type: [Number, String],
      default: undefined
    },
    // Allow custom item text/value keys (defaults align with Calendars.vue)
    itemText: {
      type: String,
      default: 'text'
    },
    itemValue: {
      type: [String, Function],
      default: 'value'
    }
  },
  computed: {
    proxyValue: {
      get() {
        return this.modelValue !== undefined ? this.modelValue : this.value;
      },
      set(val) {
        this.$emit('update:modelValue', val);
        this.$emit('input', val);
        this.$emit('change', val);
      }
    }
  }
}
</script>

<style scoped>
.header-controls {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.month-select {
  max-width: 250px;
  border-radius: 8px;
}

/* ทำให้ v-select มีขอบมนและเงาสวยงาม */
:deep(.month-select .v-input__control .v-input__slot) {
  border-radius: 8px !important;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
}

.print-button {
  border-radius: 8px;
  font-weight: 500;
  text-transform: none; /* ทำให้ตัวอักษรไม่เป็นตัวพิมพ์ใหญ่ทั้งหมด */
  font-size: 1rem;
}
</style>
