<!-- components/Search/index.vue -->
<template>
  <v-row align="center" no-gutters>
    <v-col>
      <v-text-field
        v-model="searchQuery"
        @input="onInput"
        label="ຄົ້ນຫາ"
        prepend-inner-icon="mdi-magnify"
        dense
        hide-details
        solo
        clearable
        class="rounded-lg"
      ></v-text-field>
    </v-col>
  </v-row>
</template>

<script>
export default {
  name: 'SearchComponent',
  data() {
    return {
      searchQuery: '',
    }
  },
  methods: {
    onInput() {
      this.$emit('search', this.searchQuery)
    },
  },
}
</script>

<style scoped>
 .v-text-field {
   height: 48px !important;
   width: 212px !important;
 }
</style>
