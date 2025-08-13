<template>
  <v-card class="elevation-4 rounded-xl pa-4" width="548" height="478">
    <v-card-text>
      <div class="text-center">
        <Logo class="mb-4" size="150" />
        <h2 class="text-h8 font-weight-bold black--text mb-8">ເຂົ້າສູ່ລະບົບ</h2>
      </div>

      <v-form @submit.prevent="handleLogin">
        <!-- -------------------------------------------------------------------------- -->
        <v-text-field
          v-model="username"
          placeholder="ປ້ອນຊື່ຜູ້ໃຊ້"
          outlined
          hide-details="auto"
          class="mb-5 rounded-lg"
        >
          <template v-slot:prepend-inner>
            <v-icon color="#0A5182">mdi-account</v-icon>
          </template>
        </v-text-field>

       <!-- -------------------------------------------------------------------------- -->
        <v-text-field
          v-model="password"
          placeholder="ປ້ອນລະຫັດຜ່ານ"
          outlined
          type="password"
          hide-details="auto"
          class="mb-5 rounded-lg"
        >

          <template v-slot:prepend-inner>
            <v-icon color="#0A5182">mdi-lock</v-icon>
          </template>
        </v-text-field>
      </v-form>
    </v-card-text>

    <v-card-actions class="px-4 pb-4">
      <v-btn
        @click="handleLogin"
        color="#0A5182"
        block
        x-large
        dark
        class="mb-5 rounded-lg"
      >
        ເຂົ້າສູ່ລະບົບ
      </v-btn>
    </v-card-actions>
  </v-card>
</template>

<script>
import Logo from '~/components/Logo/LogoLogin.vue'

export default {
  components: { Logo },
  layout: 'login',
  data() {
    return {
      username: '',
      password: '',
    }
  },
  methods: {
    handleLogin() {
      try {
        console.log('Logging in with:', this.username, this.password)
        localStorage.setItem('auth_token', 'your_fake_token_here')
        this.$router.push('/')
      } catch (error) {
        console.error('Login failed:', error)
      }
    },
  },
}
</script>

<style scoped>

</style>
