<!-- pages/login.vue -->
<template>
  <v-card class="elevation-4 rounded-xl pa-4" width="548" height="478">
    <v-card-text>
      <div class="text-center">
        <Logo class="mb-4" size="150" />
        <h2 class="text-h8 font-weight-bold black--text mb-8">ເຂົ້າສູ່ລະບົບ</h2>
      </div>

      <v-form ref="loginForm" v-model="isValid" @submit.prevent="handleLogin">
        <!-- Username -->
        <v-text-field
          v-model="first_name"
          placeholder="ປ້ອນຊື່ຜູ້ໃຊ້"
          outlined
          class="mb-5 rounded-lg"
          :rules="[rules.required]"
          :error-messages="fieldErrors.first_name"
        >
          <template v-slot:prepend-inner>
            <v-icon color="#0A5182">mdi-account</v-icon>
          </template>
        </v-text-field>

        <!-- Password -->
        <v-text-field
          v-model="employee_password"
          placeholder="ປ້ອນລະຫັດຜ່ານ"
          outlined
          type="password"
          class="mb-5 rounded-lg"
          :rules="[rules.required, rules.min(6)]"
          :error-messages="fieldErrors.employee_password"
        >
          <template v-slot:prepend-inner>
            <v-icon color="#0A5182">mdi-lock</v-icon>
          </template>
        </v-text-field>

        <!-- Login Button -->
        <v-btn type="submit" color="#0A5182" block x-large dark class="mb-5 rounded-lg">
          ເຂົ້າສູ່ລະບົບ
        </v-btn>
      </v-form>
    </v-card-text>
  </v-card>
</template>

<script>
import Logo from '~/components/Logo/LogoLogin.vue'
import { mapActions } from 'vuex'

export default {
  components: { Logo },
  layout: 'login',
  data() {
    return {
      first_name: '',
      employee_password: '',
      isValid: false,
      fieldErrors: {
        first_name: '',
        employee_password: ''
      },
      rules: {
        required: v => !!v || 'ຕ້ອງການຂໍ້ມູນ',
        min: len => v => (v && v.length >= len) || `ຕ້ອງຢ່າງນ້ອຍ ${len} ຕົວອັກສອນ`
      }
    }
  },
  methods: {
    ...mapActions('authUser', ['login']),
    async handleLogin() {
      this.fieldErrors.first_name = ''
      this.fieldErrors.employee_password = ''

      const form = this.$refs.loginForm
      if (!form.validate()) return

      try {
        const { success, data, message } = await this.login({
          first_name: this.first_name,
          employee_password: this.employee_password
        })

        if (success) {
          localStorage.setItem('auth_token', data.accessToken)
          this.$router.push('/employee_list')
        } else {
          this.fieldErrors.first_name = 'ຊື່ຜູ້ໃຊ້ ຫຼື ລະຫັດຜ່ານບໍ່ຖືກຕ້ອງ'
          this.fieldErrors.employee_password = 'ຊື່ຜູ້ໃຊ້ ຫຼື ລະຫັດຜ່ານບໍ່ຖືກຕ້ອງ'
        }
      } catch (error) {
        console.error('Login failed:', error)
        this.fieldErrors.first_name = 'ມີຂໍ້ຜິດພາດໃນການເຊື່ອມຕໍ່'
      }
    },
  },
}
</script>
