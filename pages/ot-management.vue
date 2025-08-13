
<template>
  <div class="pa-4">
    <v-row align="center" class="mb-0 mt-15">
      <v-col cols="12" sm="6" md="5">
        <SearchField @search="handleSearch" />
      </v-col>
      <!-- <v-spacer></v-spacer> -->
       <CalendarHeader></CalendarHeader>
    </v-row>

    <!-- ----------------------------------------------------------- -->
    <v-card>
      <Events/>
    </v-card>
  </div>
</template>

<script>


export default {

  name: 'IndexPage',
  components: {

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
