<template>
  <v-card class="elevation-4 rounded-xl pa-4" width="548" height="478">
    <v-card-text>
      <div class="text-center">
        <Logo class="mb-4" size="150" />
        <h2 class="text-h8 font-weight-bold black--text mb-8">ເຂົ້າສູ່ລະບົບ</h2>
      </div>

      <v-form @submit.prevent="handleLogin">
        <!-- -------------------------------------------------------------------------- -->
        <v-text-field v-model="first_name" placeholder="ປ້ອນຊື່ຜູ້ໃຊ້" outlined hide-details="auto"
          class="mb-5 rounded-lg">
          <template v-slot:prepend-inner>
            <v-icon color="#0A5182">mdi-account</v-icon>
          </template>
        </v-text-field>

        <!-- -------------------------------------------------------------------------- -->
        <v-text-field v-model="employee_password" placeholder="ປ້ອນລະຫັດຜ່ານ" outlined type="employee_password"
          hide-details="auto" class="mb-5 rounded-lg">

          <template v-slot:prepend-inner>
            <v-icon color="#0A5182">mdi-lock</v-icon>
          </template>
        </v-text-field>
      </v-form>
    </v-card-text>

    <v-card-actions class="px-4 pb-4">
      <v-btn @click="handleLogin()" color="#0A5182" block x-large dark class="mb-5 rounded-lg">
        ເຂົ້າສູ່ລະບົບ
      </v-btn>
    </v-card-actions>
    <div>
      <v-dialog v-model="dialog" max-width="400">
        <v-card>
          <v-card-title class="headline">Login Failed</v-card-title>
          <v-card-text>{{ errorMessage }}</v-card-text>
          <v-card-actions>
            <v-btn color="primary" text @click="dialog = false">Close</v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </div>
  </v-card>
</template>

<script>
import Logo from '~/components/Logo/LogoLogin.vue'
import index from './index.vue'
import { mapActions, mapState } from 'vuex'
export default {
  components: { Logo },
  layout: 'login',
  data() {
    return {
      first_name: '',
      employee_password: '',
      error: null,
      dialog: false,
      credentials: '',
      errorMessage: ''
    }
  },
  computed: {
    ...mapState('authUser', ['token'])
  },
  methods: {
    ...mapActions('authUser', ['login']),
    async handleLogin() {
      try {
        const { success, data, message } = await this.$store.dispatch('authUser/login', {
          first_name: this.first_name,
          employee_password: this.employee_password
        })
        if (success) {
          localStorage.setItem('auth_token', data.accessToken)
          this.$router.push('/employee_list')
          this.dialog = true
        }
        this.errorMessage = message
        this.dialog = true
      } catch (error) {
        console.error('Login failed:', error)
        this.dialog = true
      } finally {
        this.dialog = false
      }
    },
  },
}
</script>

<style scoped></style>
