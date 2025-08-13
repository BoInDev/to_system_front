<template>
  <v-navigation-drawer
    v-model="internalDrawer"
    :permanent="$vuetify.breakpoint.mdAndUp"
    app
    color="#0A5182"
    dark
  >
    <!-- ---------------------------------------------------------------------------- -->
    <template v-slot:prepend>
      <v-list-item class="px-2 text-center mt-5 mb-5">
        <v-list-item-content>
          <v-list-item-title >
            <logo />
          </v-list-item-title>
        </v-list-item-content>
      </v-list-item>
    </template>
    <!-- ---------------------------------------------------------------------------- -->
    <v-list dense nav>
      <v-list-item-group v-model="selectedItem" class="mx-4">
        <v-list-item
          v-for="(item, i) in items"
          :key="i"
          :to="item.to"
          exact
          class="mb-2"
        >
          <v-list-item-icon>
            <v-icon>{{ item.icon }}</v-icon>
          </v-list-item-icon>
          <v-list-item-content>
            <v-list-item-title>{{ item.title }}</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list-item-group>
    </v-list>
  </v-navigation-drawer>
</template>

<script>
import Logo from './Logo/Logo.vue'
export default {
  components: { Logo },
  name: 'Sidebar',
  props: {
    value: {
      type: Boolean,
      default: null,
    },
  },
  data() {
    return {
      selectedItem: 0,
      items: [
        { title: 'ຈັດການພະນັກງານ', icon: 'mdi-account-group-outline', to: '/' },
        { title: 'ຈັດການມື້ OT', icon: 'mdi-calendar-week-outline', to: '/ot-management' }, // <-- แก้ไขไอคอนนี้
        { title: 'ຈັດການ File OT', icon: 'mdi-file-outline', to: '/ot-file-management' },
        { title: 'ລາຍງານ', icon: 'mdi-file-chart-outline', to: '/reports' },
      ],
    }
  },
  computed: {
    internalDrawer: {
      get() {
        return this.value
      },
      set(val) {
        this.$emit('input', val)
      },
    },
  },
}
</script>

<style lang="scss" scoped>
.v-list-item-group {

  .v-list-item--active {
    background-color: #ffffff;
    border-radius: 5px;
    .v-list-item__title,
    .v-icon {
      color: #0A5182 !important;
    }
  }
}


::v-deep .v-list-item__title {
  font-size: 16px;
  font-weight: 500;
}
</style>
