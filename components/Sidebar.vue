<!-- components/Sidebar.vue -->
<template>
  <v-navigation-drawer
    v-model="internalDrawer"
    :permanent="$vuetify.breakpoint.mdAndUp"
    app
    color="#0A5182"
    dark
  >
    <template v-slot:prepend>
      <v-list-item class="px-2 text-center mt-5 mb-5">
        <v-list-item-content>
          <v-list-item-title>
            <logo />
          </v-list-item-title>
        </v-list-item-content>
      </v-list-item>
    </template>

    <v-list dense nav>
      <v-list-item-group :value="activeItem" class="mx-4">
        <!-- ລູບ navItems ທີ່ດຶງມາຈາກ Vuex store -->
        <v-list-item
          v-for="(item, i) in navItems"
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
import { mapGetters } from 'vuex'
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
  computed: {
    // ดึง navItems จาก store มาใช้งาน
    ...mapGetters(['navItems']),

    // จัดการ v-model ที่รับมาจาก layout
    internalDrawer: {
      get() {
        return this.value
      },
      set(val) {
        this.$emit('input', val)
      },
    },
    // หา index ของเมนูที่ active อยู่ ณ ปัจจุบันโดยเทียบกับ URL
    activeItem() {
      return this.navItems.findIndex(item => item.to === this.$route.path)
    }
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
