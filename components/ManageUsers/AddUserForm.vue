<template>
  <div> 
    <v-row justify="center">
      <v-dialog v-model="dialog" persistent max-width="600px">
        <v-card>
          <v-card-title>
            <span class="text-h5">ເພີ່ມຜູ້ໃຊ້ໃໝ່</span>
          </v-card-title>

          <v-card-text class="pt-0 pb-0">
            <v-container fluid class="pa-2">
              <v-alert v-if="saveError" type="error" dense text class="mb-4">
                {{ saveError }}
              </v-alert>

              <v-form ref="form" v-model="valid">
                <v-row dense>
                  <v-col cols="6">
                    <v-text-field
                      v-model="user.firstName"
                      label="ຊື່"
                      :rules="[rules.required]"
                      density="compact"
                      variant="outlined"
                      hide-details="auto"
                    />
                  </v-col>
                  <v-col cols="6">
                    <v-text-field
                      v-model="user.lastName"
                      label="ນາມສະກຸນ"
                      :rules="[rules.required]"
                      density="compact"
                      variant="outlined"
                      hide-details="auto"
                    />
                  </v-col>
                  <v-col cols="12">
                    <v-select
                      v-model="user.position"
                      :items="allRoles"
                      item-text="role_name"
                      item-value="role_id"
                      label="ຕຳແໜ່ງ"
                      :rules="[rules.required]"
                      density="compact"
                      variant="outlined"
                      hide-details="auto"
                      :loading="rolesStatus === 'loading'"
                      :disabled="rolesStatus === 'loading'"
                      :error-messages="rolesError"
                    />
                  </v-col>
                  <v-col cols="6">
                    <v-text-field
                      v-model="user.phone"
                      label="ເບີໂທ"
                      :rules="[rules.required, rules.phone]"
                      density="compact"
                      variant="outlined"
                      hide-details="auto"
                    />
                  </v-col>
                  <v-col cols="6">
                    <v-text-field
                      v-model="user.password"
                      label="ລະຫັດ"
                      :rules="[rules.required, rules.minLength(6)]"
                      :append-inner-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                      :type="showPassword ? 'text' : 'password'"
                      @click:append-inner="showPassword = !showPassword"
                      density="compact"
                      variant="outlined"
                      hide-details="auto"
                    />
                  </v-col>
                </v-row>
              </v-form>
            </v-container>
          </v-card-text>

          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn color="grey darken-1" text @click="closeDialog">ປິດ</v-btn>
            <v-btn
              color="blue darken-1"
              text
              :loading="addUserStatus === 'loading'"
              :disabled="!valid"
              @click="saveUser"
            >
              ບັນທຶກ
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>

    <!-- 2. Success Dialog -->
    <success-dialog
      v-model="showSuccessDialog"
      :message="successMessage"
    />
  </div>
</template>

<script>
import SuccessDialog from '~/components/Shared/SuccessDialog.vue'

export default {
  components: {
    SuccessDialog,
  },

  data() {
    return {
      dialog: false,
      valid: true,
      showPassword: false,
      saveError: null,
      user: {
        firstName: '',
        lastName: '',
        position: null,
        phone: '',
        password: '',
      },
      rules: {
        required: (value) => !!value || 'ຈໍາເປັນຕ້ອງປ້ອນ',
        phone: (value) => /^[0-9\s+]+$/.test(value) || 'ເບີໂທບໍ່ຖືກຕ້ອງ',
        minLength: (len) => (v) => (v || '').length >= len || `ຢ່າງນ້ອຍ ${len} ໂຕອັກສອນ`,
      },

      showSuccessDialog: false,
      successMessage: '',
    }
  },

  async fetch() {
    await this.$store.dispatch('roles/fetchAll')
  },

  computed: {
    allRoles() {
      return this.$store.getters['roles/all']
    },
    rolesStatus() {
      return this.$store.getters['roles/status']
    },
    rolesError() {
      return this.$store.getters['roles/error']
    },
    addUserStatus() {
      return this.$store.getters['authUser/addUserStatus']
    },
  },

  methods: {
    openDialog() {
      this.resetForm()
      this.dialog = true
    },

    closeDialog() {
      this.dialog = false
      this.resetForm()
    },

    resetForm() {
      if (this.$refs.form) {
        this.$refs.form.resetValidation()
      }
      this.user = {
        firstName: '',
        lastName: '',
        position: null,
        phone: '',
        password: '',
      }
      this.saveError = null
      this.$store.dispatch('authUser/resetAddUserStatus')
    },

    async saveUser() {
      this.saveError = null
      const isValid = this.$refs.form.validate()
      if (!isValid) return

      const result = await this.$store.dispatch('authUser/addUser', this.user)

      if (result.success) {
        this.closeDialog()
        this.successMessage = result.message || 'ເພີ່ມຜູ້ໃຊ້ສຳເລັດ'
        this.showSuccessDialog = true
        this.$emit('user-saved')
      } else {
        this.saveError = result.message
      }
    },
  },
}
</script>

<style scoped>
.v-btn {
  text-transform: none;
  letter-spacing: normal;
}
</style>
