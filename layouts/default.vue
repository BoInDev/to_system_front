<!-- layouts/default.vue -->
<template>
  <v-app>
    <!-- Navbar จะส่ง event มาเมื่อกดปุ่มเมนูบนมือถือ -->
    <Navbar @toggle-drawer="drawer = !drawer" />

    <!-- Sidebar รับค่าสถานะการเปิด/ปิด ผ่าน v-model -->
    <Sidebar v-model="drawer" />

    <!-- พื้นหลังหลักของแอปพลิเคชัน -->
    <v-main style="background-color: #F0F8FF;">
      <v-container fluid>
        <!-- เนื้อหาจาก pages/... จะถูกแสดงที่นี่ -->
        <Nuxt />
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
      drawer: null, // ค่าเริ่มต้นสำหรับควบคุม Sidebar
    }
  },
  // ---> ★★★ จุดสำคัญที่สุดอยู่ตรงนี้ ★★★ <---
  watch: {
    // เราจะคอย "เฝ้าดู" การเปลี่ยนแปลงของ path ใน URL
    '$route.path': {
      // เมื่อ path เปลี่ยน, ฟังก์ชัน handler จะทำงาน
      handler(newPath) {
        // สั่งให้ Vuex action 'updatePageTitle' ทำงาน โดยส่ง path ใหม่ไปด้วย
        this.$store.dispatch('updatePageTitle', newPath)
      },
      // immediate: true หมายถึง ให้ฟังก์ชันนี้ทำงานทันทีที่หน้าถูกโหลดครั้งแรก
      // เพื่อให้ title ถูกต้องเสมอ แม้จะ refresh หน้าเว็บ
      immediate: true,
    },
  },
}
</script>

<style>
/* สามารถใส่ global style ที่นี่ได้ */
</style>
