<!-- components/Navbar.vue -->
<template>
  <v-app-bar app color="#FCFCFC" dense class="app-bar-style">
    <v-app-bar-nav-icon v-if="$vuetify.breakpoint.smAndDown" @click.stop="$emit('toggle-drawer')"></v-app-bar-nav-icon>

    <!-- ສະແດງ pageTitle ທີ່ດຶງມາຈາກ Vuex store -->
    <v-toolbar-title class="toolbar-title-style mt-3">
      {{ pageTitle }}
    </v-toolbar-title>

    <v-spacer></v-spacer>

    <v-menu offset-y bottom left>
      <template v-slot:activator="{ on, attrs }">
        <v-btn text rounded v-bind="attrs" v-on="on" class="px-2 mt-3">
          <v-avatar color="primary" size="36" class="mr-2">
            <span class="white--text text-h6">
              {{ user.first_name ? user.first_name.charAt(0) : "" }}
            </span>
          </v-avatar>
          <div class="d-none d-sm-flex flex-column text-left ml-2">
            <span class="black--text font-weight-bold" style="line-height: 1">{{
              user.first_name
            }}</span>
            <span class="black--text" style="font-size: 0.7rem">{{
              user.role_name
            }}</span>
          </div>
          <v-icon right color="black">mdi-chevron-down</v-icon>
        </v-btn>
      </template>

      <v-list dense>
        <v-list-item link @click="Userprofile">
          <v-list-item-icon class="mr-3">
            <v-icon>mdi-account-circle-outline</v-icon>
          </v-list-item-icon>
          <v-list-item-content>
            <v-list-item-title>ໂປຣໄຟລ໌</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
        <v-divider></v-divider>
        <v-list-item link @click="handleLogout">
          <v-list-item-icon class="mr-3">
            <v-icon color="error">mdi-logout</v-icon>
          </v-list-item-icon>
          <v-list-item-content>
            <v-list-item-title class="error--text">ອອກຈາກລະບົບ</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list>
    </v-menu>
  </v-app-bar>
</template>

<script>
import { mapGetters, mapState } from "vuex";

export default {
  name: "Navbar",
  computed: {
    ...mapState("authUser", ["user"],),
    ...mapGetters(["pageTitle", "navItems"]),

  },
  methods: {
    handleLogout() {
      try {
        this.$store.commit('authUser/clearAuth');
        if (process.client) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          localStorage.removeItem('auth_token');
        }
        this.$router.replace("/login");
      } catch (error) {
        console.error("ມີຂໍ້ຜິດພາດໃນຂະນະອອກຈາກລະບົບ:", error);
      }
    },
    Userprofile() {
      this.$router.push("/profile");
    },
  },
};
</script>

<style scoped>
.app-bar-style {
  padding: 10px;
  margin: 25px;
  margin-top: 20px !important;
  height: 81px !important;
  border-radius: 12px !important;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1),
    0 2px 4px -2px rgba(0, 0, 0, 0.1) !important;
}

.toolbar-title-style {
  font-size: 20px !important;
  font-weight: bold !important;
  color: #000;
}
</style>
