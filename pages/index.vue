<template>
  <div class="pa-4">
    <v-row align="center" class="mb-0 mt-15">
      <v-col cols="12" sm="6" md="5">
        <SearchField @search="handleSearch" />
      </v-col>
      <v-spacer></v-spacer>

      <v-col cols="auto">
        <v-btn
          color="#0A5182"
          @click="openAddEmployeeDialog"
          large
          class="rounded-lg"
        >
          <v-icon color="#FFFFFF" left>mdi-account-multiple-plus-outline</v-icon>
          <span class="white--text">ເພີ່ມພະນັກງານ</span>
        </v-btn>
      </v-col>
    </v-row>

    <!-- ----------------------------------------------------------- -->
    <v-card>
      <Table/>
    </v-card>
  </div>
</template>

<script>
import SearchField from '~/components/Search/index.vue'

export default {
  name: 'IndexPage',
  components: {
    SearchField,
  },
  methods: {
    handleSearch(query) {
      console.log('ຄົ້ນຫາ:', query);
    },
    openAddEmployeeDialog() {
      console.log('ກົດປຸ່ມເພີ່ມພະນັກງານ!');
    },
  },
}
</script>

<style lang="scss" scoped>
  .v-card {
    border-radius: 12px !important;
  }
  .v-btn {
    width: 156px !important;
    height: 56px !important;
  }
</style>
