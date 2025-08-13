<template>
  <v-app dark>
    <navbar @toggle-drawer="drawer = !drawer" />
    <sidebar v-model="drawer" />
    <v-main>
      <v-container fluid>
        <nuxt />
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
import Navbar from '~/components/Navbar.vue'
import Sidebar from '~/components/Sidebar.vue'

export default {
  name: 'DefaultLayout',
  components: {
    Navbar,
    Sidebar,
  },
  data() {
    return {

      drawer: null,
    }
  },
}
</script>

<style>
.v-application--wrap {
  background-color: #F0F8FF;
}
</style>
