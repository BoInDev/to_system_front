<template>
  <div>
    <!-- The v-row and v-dialog structure is kept -->
    <v-row justify="center">
      <v-dialog v-model="dialog" persistent max-width="500px">
        <v-card>
          <!-- 1. Title updated to match the image -->
          <v-card-title>
            <span class="text-h5">ເພີ່ມຜູ້ໃຊ້</span>
            <v-spacer></v-spacer>
            <v-btn icon @click="closeDialog" variant="text">
              <v-icon>mdi-close</v-icon>
            </v-btn>
          </v-card-title>

          <v-card-text class="pt-2 pb-0">
            <v-container fluid class="pa-2">
              <v-alert v-if="saveError" type="error" dense text class="mb-4">
                {{ saveError }}
              </v-alert>

              <v-form ref="form" v-model="valid" lazy-validation>
                <v-row>
                  <!-- 2. Username field -->
                  <v-col cols="12">
                    <label class="d-block mb-2">ຊື່ຜູ້ໃຊ້</label>
                    <v-text-field
                      v-model="user.username"
                      placeholder="ປ້ອນຊື່ຜູ້ໃຊ້"
                      :rules="[rules.required]"
                      density="compact"
                      variant="outlined"
                      hide-details="auto"
                    />
                  </v-col>

                  <!-- 3. User Role/Permission field -->
                  <v-col cols="12">
                     <label class="d-block mb-2">ສິດຜູ້ໃຊ້</label>
                    <v-select
                      v-model="user.role_id"
                      :items="allRoles"
                      item-text="role_name"
                      item-value="role_id"
                      :rules="[rules.required]"
                      density="compact"
                      variant="outlined"
                      hide-details="auto"
                      :loading="rolesStatus === 'loading'"
                      :disabled="rolesStatus === 'loading'"
                      :error-messages="rolesError"
                      placeholder="ເລືອກສິດຜູ້ໃຊ້"
                    />
                  </v-col>

                  <!-- 4. Password field -->
                  <v-col cols="12">
                    <label class="d-block mb-2">ລະຫັດຜ່ານ</label>
                    <v-text-field
                      v-model="user.password"
                      placeholder="ປ້ອນລະຫັດຜ່ານ"
                      :rules="[rules.required, rules.minLength(6)]"
                      :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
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

          <v-card-actions class="pa-4">
            <v-spacer></v-spacer>
            <!-- 5. Buttons styled to match the image -->
            <v-btn
              color="grey-lighten-2"
              variant="flat"
              @click="closeDialog"
              class="mr-2"
            >
              ຍົກເລີກ
            </v-btn>
            <v-btn
              color="blue-darken-2"
              variant="flat"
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

    <!-- Success Dialog remains for good user experience -->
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
      // 6. User data model simplified to match the new form
      user: {
        username: '',
        role_id: null,
        password: '',
      },
      rules: {
        required: (value) => !!value || 'Required.',
        minLength: (len) => (v) => (v || '').length >= len || `At least ${len} characters`,
      },
      showSuccessDialog: false,
      successMessage: '',
    }
  },

  computed: {
    // Roles computed properties are kept
    allRoles() {
      // For Vuetify 3, use item-title and item-value props
      return this.$store.getters['roles/all']
    },
    rolesStatus() {
      return this.$store.getters['roles/status']
    },
    rolesError() {
      return this.$store.getters['roles/error']
    },
    addUserStatus() {
      return this.$store.getters['user/addUserStatus']
    },
    // Unused address computed properties are removed
  },

  methods: {
    openDialog() {
      this.resetForm()
      this.dialog = true
      // Fetch roles when the dialog opens
      this.$store.dispatch('roles/fetchAll')
    },
    closeDialog() {
      this.dialog = false
      this.resetForm()
    },
    resetForm() {
      if (this.$refs.form) {
        this.$refs.form.resetValidation()
      }
      // 7. Reset logic updated for the new user model
      this.user = {
        username: '',
        role_id: null,
        password: '',
      }
      this.saveError = null
      this.$store.dispatch('user/resetAddUserStatus')
    },
    // Unused address methods are removed
    async saveUser() {
      this.saveError = null
      const { valid } = await this.$refs.form.validate()
      if (!valid) {
        return
      }
      // The dispatch action will now send the new, simpler user object
      const result = await this.$store.dispatch('authUser/addUser', this.user)

      if (result.success) {
        this.closeDialog()
        this.successMessage = result.message || 'User added successfully'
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
/* Scoped styles can be kept for button text transform if needed */
.v-btn {
  text-transform: none;
  letter-spacing: normal;
}
</style>
