<!-- page/login.vue -->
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
// ไม่จำเป็นต้อง import index จาก './index.vue' ครับ
// import index from './index.vue'
import { mapActions } from 'vuex' // mapState ไม่ได้ถูกใช้งานโดยตรงใน template ลบออกได้

export default {
  components: { Logo },
  layout: 'login',
  data() {
    return {
      first_name: '',
      employee_password: '',
      dialog: false,
      errorMessage: ''
    }
  },
  // computed: { ... } ถ้าไม่ได้ใช้ ก็ลบออกได้
  methods: {
    ...mapActions('authUser', ['login']),
    async handleLogin() {
      try {
        const { success, data, message } = await this.$store.dispatch('authUser/login', {
          first_name: this.first_name,
          employee_password: this.employee_password
        })

        if (success) {
          // ถ้าสำเร็จ ให้เก็บ token แล้ว redirect
          localStorage.setItem('auth_token', data.accessToken)
          this.$router.push('/employee_list') // หรือไปหน้าหลัก '/' ก็ได้
        } else {
          // ถ้าไม่สำเร็จ (เช่น รหัสผิด) ให้แสดงข้อความ error
          this.errorMessage = message || 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง'
          this.dialog = true
        }
      } catch (error) {
        // กรณีเกิด Error จากระบบ เช่น network error
        console.error('Login failed:', error)
        this.errorMessage = 'เกิดข้อผิดพลาดในการเชื่อมต่อ กรุณาลองใหม่อีกครั้ง'
        this.dialog = true
      }
      // ไม่ต้องมี finally { this.dialog = false } เพราะจะทำให้ dialog ปิดทันที
    },
  },
}
</script>
<style scoped></style>
