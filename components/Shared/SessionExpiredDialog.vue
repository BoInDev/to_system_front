<template>
  <v-dialog v-model="dialog" persistent max-width="420">
    <v-card class="rounded-xl">
      <v-card-title class="text-h6 font-weight-bold red--text">
        ໝົດເວລາໃນການໃຊ້ງານ
      </v-card-title>

      <v-card-text class="text-body-2">
        ການໃຊ້ງານຂອງທ່ານໝົດອາຍຸແລ້ວ ກະລຸນາເຂົ້າລະບົບອີກຄັ້ງ
      </v-card-text>

      <v-card-actions class="d-flex justify-end">
        <v-btn text color="grey" @click="dialog = false">
          ຍົກເລີກ
        </v-btn>
        <v-btn color="red darken-1" dark @click="handleLogout">
          ເຂົ້າລະບົບໃໝ່
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  name: "SessionExpiredDialog",
  props: {
    value: { type: Boolean, default: false }
  },
  computed: {
    dialog: {
      get() { return this.value },
      set(val) { this.$emit("input", val) }
    }
  },
  methods: {
    handleLogout() {
      localStorage.clear()
      this.$router.push("/login")
    }
  }
}
</script>
