<template>
  <div class="allDiv">
    <v-container fluid class="container1">
      <v-card class="pa-12">
        <!-- Header Profile -->
        <v-row align="center" class="mb-6">
          <v-col cols="auto">
            <!-- ✅ ປັບປຸງສ່ວນສະແດງຮູບໃຫ້ມີ Loading Overlay -->
            <div style="position: relative; display: inline-block; margin-left: -30px;">
              <v-avatar size="150" color="#f0f0f0" style="border-radius: 50%; position: relative; overflow: hidden; cursor: pointer;" @click="$refs.fileInput.click()">
                <img v-if="profileImageSrc" :src="profileImageSrc" style="object-fit: cover; width: 100%; height: 100%" />
                <v-icon v-else size="170" color="#363636" style="line-height: 150px">mdi-account-circle</v-icon>
                <input ref="fileInput" type="file" accept="image/*" class="d-none" @change="onFileChange" />
                 <!-- Loading Overlay -->
                <v-overlay :value="isUploadingImage" absolute color="#f0f0f0" opacity="0.7">
                  <v-progress-circular indeterminate color="#0A5182" size="64"></v-progress-circular>
                </v-overlay>
              </v-avatar>
              <v-btn large icon color="#0A5182" class="position-absolute" style="bottom: 5px; left: 100px; background-color: #0a5182; color: white; border-radius: 50%; box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);" @click="$refs.fileInput.click()">
                <v-icon color="white">mdi-pencil-outline</v-icon>
              </v-btn>
            </div>
          </v-col>
          <v-col>
            <h3 class="text-h6">{{ form.firstName }} {{ form.lastName }}</h3>
            <p class="text-subtitle-1">{{ form.position }}</p>
          </v-col>
        </v-row>

        <!-- Personal Info -->
        <v-row justify="space-between" align="center" class="mb-3">
          <span class="text-subtitle-1 font-weight-bold">ຂໍ້ມູນສ່ວນຕົວ</span>
          <v-btn small outlined color="#0A5182" @click="dialogPersonal = true">
            <v-icon left>mdi-pencil</v-icon>ແກ້ໄຂ
          </v-btn>
        </v-row>
        <v-row>
          <v-col cols="12" sm="6"><span class="text-grey">ຊື່</span><p>{{ form.firstName }}</p></v-col>
          <v-col cols="12" sm="6"><span class="text-grey">ນາມສະກຸນ</span><p>{{ form.lastName }}</p></v-col>
          <v-col cols="12" sm="6"><span class="text-grey">ເພດ</span><p>{{ form.gender }}</p></v-col>
          <v-col cols="12" sm="6"><span class="text-grey">ເບີໂທ</span><p>{{ form.phone }}</p></v-col>
          <v-col cols="12" sm="6"><span class="text-grey">ຕຳແໜ່ງ</span><p>{{ form.position }}</p></v-col>
        </v-row>

        <v-divider class="my-4"></v-divider>

        <!-- Address Info -->
        <v-row justify="space-between" align="center" class="mb-3">
          <span class="text-subtitle-1 font-weight-bold">ຂໍ້ມູນທີ່ຢູ່</span>
          <v-btn small outlined color="#0A5182" @click="dialogAddress = true">
            <v-icon left>mdi-pencil</v-icon>ແກ້ໄຂ
          </v-btn>
        </v-row>
        <v-row>
          <v-col cols="12" sm="6"><span class="text-grey">ບ້ານ</span><p>{{ form.address.village }}</p></v-col>
          <v-col cols="12" sm="6"><span class="text-grey">ເມືອງ</span><p>{{ form.address.district }}</p></v-col>
          <v-col cols="12" sm="6"><span class="text-grey">ແຂວງ</span><p>{{ form.address.province }}</p></v-col>
        </v-row>

        <!-- ================= DIALOGS COMPONENTS ================= -->
        <PersonalEditDialog
          v-model="dialogPersonal"
          :initial-data="personalData"
          @save="savePersonal"
        />
        <AddressEditDialog
          v-model="dialogAddress"
          :initial-data="form.address"
          @save="saveAddress"
          :loading="isUpdatingAddress"
        />

        <SuccessDialog
          v-model="showSuccessDialog"
          :message="successMessage"
        />

      </v-card>
    </v-container>
  </div>
</template>

<script>
import { mapState,mapMutations,mapActions,mapGetters } from 'vuex';
import PersonalEditDialog from '~/components/Profile/PersonEditDialog.vue';
import AddressEditDialog from '~/components/Profile/AddressEditDialog.vue';
import SuccessDialog from '~/components/Shared/SuccessDialog.vue';

export default {
  components: {
    PersonalEditDialog,
    AddressEditDialog,
    SuccessDialog,
  },
  props: {
    editedUser: { type: Object, default: () => ({}) },
  },
  data() {
    return {
      preview: null, // ສຳລັບສະແດງຮູບທີ່ເລືອກທັນທີ
      isUploadingImage: false, // ✅ State ສຳລັບ loading indicator
      dialogPersonal: false,
      dialogAddress: false,
      showSuccessDialog: false,
      successMessage: '',
      form: {
        employee_id: null,
        firstName: '',
        lastName: '',
        gender: '',
        phone: '',
        position: '',
        address: {
          village: 'ທົ່ງພານທອງ',
          district: 'ສີສັດຕະນາກ',
          province: 'ນະຄອນຫຼວງວຽງຈັນ',
        },
      },
    };
  },
  computed: {
    ...mapState('authUser', ['user']),
    ...mapGetters('employees', ['isUpdatingAddress']),
    ...mapState('empoyes', ['addressUpdateError']),

    personalData() {
      const { employee_id, firstName, lastName, gender, phone, position } = this.form;
      return { employee_id, firstName, lastName, gender, phone, position };
    },

    // ✅ Computed property ສຳລັບສະແດງຜົນຮູບພາບ
    profileImageSrc() {
      // ໃຫ້ສະແດງຮູບທີ່ເລືອກໃໝ່ (preview) ກ່ອນ, ຖ້າບໍ່ມີແມ່ນໃຫ້ເອົາຮູບຈາກ store
      return this.preview || (this.user && this.user.profile_image_url) || null;
    }
  },
  watch: {
    // Watch for changes in user data from store (e.g., from EditUserForm)
    user: {
      handler(newUser) {
        if (newUser) {
          this.updateFormFromUser(newUser);
        }
      },
      deep: true,
      immediate: false
    },
    // Watch for changes in editedUser prop (if used from parent)
    editedUser: {
      handler(newUser) {
        if (newUser && newUser.employee_id) {
          this.updateFormFromUser(newUser);
        }
      },
      deep: true,
      immediate: false
    }
  },
  mounted() {
    if (process.client) {
      try {
        const lsUserRaw = localStorage.getItem('user')
        if (lsUserRaw) {
          const lsUser = JSON.parse(lsUserRaw)
          // Sync Vuex store to the latest localStorage user (source of truth)
          if (lsUser && typeof lsUser === 'object') {
            this.$store.commit('authUser/setUser', lsUser)
            this.updateFormFromUser(lsUser)
            return
          }
        }
      } catch (e) {
        // ignore parse errors and fallback to store
      }
    }
    if (this.user) {
      this.updateFormFromUser(this.user)
    }
  },
  methods: {
    ...mapMutations('authUser', ['UPDATE_USER_PROFILE', 'UPDATE_USER_ADDRESS']),
    ...mapActions('employees', ['updateAddress']),
    ...mapActions('authUser', ['uploadProfileImage']), // ✅ Map action ໃໝ່ເຂົ້າມາ

    // Helper method to update form data from user store
    updateFormFromUser(user) {
      this.form.employee_id = user.employee_id || null;
      this.form.firstName = user.first_name || '';
      this.form.lastName = user.last_name || '';
      this.form.position = user.role_name || '';
      this.form.phone = user.phone || '2012345678';
      this.form.gender = user.gender || 'ຊາຍ';

      this.form.address = {
        village: user.village_name || '',
        district: user.district_name || '',
        province: user.province_name || '',
        village_id: user.village_id || null,
      };
    },

    // ✅ ອັບເດດ method onFileChange ໃຫ້ເຮັດວຽກກັບ API
    async onFileChange(event) {
      const file = event.target.files[0];
      if (!file) return;

      // 1. ສ້າງ URL ຊົ່ວຄາວເພື່ອສະແດງຜົນໃນ UI ທັນທີ
      this.preview = URL.createObjectURL(file);

      // 2. ສະແດງ loading indicator
      this.isUploadingImage = true;

      try {
        // 3. ເອີ້ນໃຊ້ action ເພື່ອອັບໂຫລດໄຟລ໌
        const success = await this.uploadProfileImage(file);

        if (success) {
          // 4. ຖ້າສຳເລັດ, ສະແດງ dialog ຢືນຢັນ
          this.successMessage = 'ອັບເດດຮູບໂປຣໄຟລ໌ສຳເລັດແລ້ວ.';
          this.showSuccessDialog = true;
        } else {
          // 5. ຖ້າລົ້ມເຫຼວ, ແຈ້ງເຕືອນ (ສາມາດປັບປຸງເປັນ dialog ແຈ້ງເຕືອນໄດ້)
          alert('ເກີດຂໍ້ຜິດພາດໃນການອັບໂຫລດຮູບ.');
          this.preview = null; // ລຶບ preview ອອກຖ້າອັບໂຫລດບໍ່ສຳເລັດ
        }
      } catch (error) {
        console.error('Error uploading profile image:', error);
        alert('ເກີດຂໍ້ຜິດພາດໃນການອັບໂຫລດຮູບ.');
        this.preview = null;
      } finally {
        // 6. ເຊື່ອງ loading indicator
        this.isUploadingImage = false;
        // ລ້າງຄ່າໃນ file input ເພື່ອໃຫ້ສາມາດເລືອກໄຟລ໌ເກົ່າຊ້ຳໄດ້
        this.$refs.fileInput.value = '';
      }
    },

    savePersonal(updatedData) {
      Object.assign(this.form, updatedData);

      const profilePayload = {
        first_name: updatedData.firstName,
        last_name: updatedData.lastName,
        phone: updatedData.phone,
        gender: updatedData.gender,
        role_name: updatedData.position,
      }

      this.UPDATE_USER_PROFILE(profilePayload);
      this.successMessage = 'ອັບເດດຂໍ້ມູນສ່ວນຕົວສຳເລັດແລ້ວ.';
      this.showSuccessDialog = true;
    },
   async saveAddress(updatedAddress) {
      const payload ={
        employee_id: this.form.employee_id,
        village_id: updatedAddress.village_id,
      }
      const success = await this.updateAddress(payload);
      if (success) {
        this.form.address.village = updatedAddress.village;
        this.form.address.district = updatedAddress.district;
        this.form.address.province = updatedAddress.province;

         this.UPDATE_USER_ADDRESS(updatedAddress);
        this.successMessage = 'ອັບເດດຂໍ້ມູນທີ່ຢູ່ສຳເລັດແລ້ວ.';
        this.showSuccessDialog = true;
      }
      else {
        alert(`Error: ${this.addressUpdateError}`);
        console.log("Update failed:", this.addressUpdateError);
      }
    },
  },
};
</script>

<style scoped>
.position-relative { position: relative; }
.position-absolute { position: absolute; }
.text-grey { color: #6b7280; }
.d-none { display: none; }
.allDiv { display: flex; border-radius: 20px; width: 100%; max-height: 75vh; overflow-y: auto; }
</style>
