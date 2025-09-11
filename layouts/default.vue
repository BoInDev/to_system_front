<!-- layouts/default.vue -->
<template>
  <v-app>
    <!-- Navbar ສົ່ງ event ເມື່ອກົດປຸ່ມເມນູໃນມືຖື -->
    <Navbar @toggle-drawer="drawer = !drawer" />

    <!-- Sidebar ຮັບຄ່າເປີດ/ປິດ ຜ່ານ v-model -->
    <Sidebar v-model="drawer" />

    <!-- Popup ເມື່ອ session ໝົດອາຍຸ -->
    <SessionExpiredDialog v-model="showSessionExpired" />

    <v-main style="background-color: #F0F8FF; height: 100vh; overflow: hidden;">
      <v-container fluid style="height: 100%; overflow: hidden;">
        <Nuxt />
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
import Navbar from '~/components/Navbar.vue'
import Sidebar from '~/components/Sidebar.vue'
import SessionExpiredDialog from '~/components/Shared/SessionExpiredDialog.vue'

export default {
  name: 'DefaultLayout',
  components: {
    Navbar,
    Sidebar,
    SessionExpiredDialog
  },
  data() {
    return {
      drawer: null,
      showSessionExpired: false,
    }
  },
  mounted() {
    this.$root.$on('session-expired', () => {
      this.showSessionExpired = true
    })
  },
  watch: {
    '$route.path': {
      handler(newPath) {
        this.$store.dispatch('updatePageTitle', newPath)
      },
      immediate: true,
    },
  },
}
</script>

<style>
html, body {
  margin: 0;
  height: 100%;
  overflow: hidden;
}

::-webkit-scrollbar {
  display: none;
}

.v-application--wrap {
  min-height: 100vh;
  overflow: hidden;
}
</style>
