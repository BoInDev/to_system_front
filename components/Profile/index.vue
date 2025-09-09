<template>
  <div class="allDiv">
    <v-container fluid class="container1">
      <v-card class="pa-12">
        <!-- Header Profile -->
        <v-row align="center" class="mb-6">
          <v-col cols="auto">
            <div style="position: relative; display: inline-block; margin-left: -30px;">
              <v-avatar size="150" color="#f0f0f0" style="border-radius: 50%; position: relative; overflow: hidden; cursor: pointer;" @click="$refs.fileInput.click()">
                <img v-if="preview" :src="preview" style="object-fit: cover; width: 90%; height: 90%" />
                <v-icon v-else size="170" color="#363636" style="line-height: 150px">mdi-account-circle</v-icon>
                <input ref="fileInput" type="file" accept="image/*" class="d-none" @change="onFileChange" />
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

        <!-- ✅ ເພີ່ມ Success Dialog ເຂົ້າມາບ່ອນນີ້ -->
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
import SuccessDialog from '~/components/Shared/SuccessDialog.vue'; // ✅ Import component ໃໝ່

export default {
  components: {
    PersonalEditDialog,
    AddressEditDialog,
    SuccessDialog, // ✅ ລົງທະບຽນ component
  },
  data() {
    return {
      preview: null,
      dialogPersonal: false,
      dialogAddress: false,
      showSuccessDialog: false, // ✅ data ສຳລັບຄວບຄຸມການສະແດງຜົນ
      successMessage: '', // ✅ data ສຳລັບຂໍ້ຄວາມ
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
    //
    ...mapGetters('employees', ['isUpdatingAddress']),
    //
    ...mapState('empoyes', ['addressUpdateError']),
    //
    personalData() {
      // ຂໍ້ມູນທີ່ສົ່ງໄປຫາ Dialog ຍັງຄືເກົ່າ
      const { employee_id, firstName, lastName, gender, phone, position } = this.form;
      return { employee_id, firstName, lastName, gender, phone, position };
    }
  },
  mounted() {
    if (this.user) {
      this.form.employee_id = this.user.employee_id || null;
      this.form.firstName = this.user.first_name || '';
      this.form.lastName = this.user.last_name || '';
      this.form.position = this.user.role_name || '';
      this.form.phone = this.user.phone || '2012345678';
      this.form.gender = this.user.gender || 'ຊາຍ';

      //
      this.form.address = {
        village: this.user.village_name || '',
        district: this.user.district_name || '',
        province: this.user.province_name || '',
        village_id: this.user.village_id || null, 
      };
    }
  },
  methods: {
    ...mapMutations('authUser', ['UPDATE_USER_PROFILE', 'UPDATE_USER_ADDRESS']),

    ...mapActions('employees', ['updateAddress']),

    onFileChange(event) {
      const file = event.target.files[0];
      if (file) this.preview = URL.createObjectURL(file);
    },
    savePersonal(updatedData) {
      // 1. ອັບເດດຂໍ້ມູນໃນຫນ້າ UI
      Object.assign(this.form, updatedData);

      const profilePayload = {
        first_name: updatedData.firstName,
        last_name: updatedData.lastName,
        phone: updatedData.phone,
        gender: updatedData.gender,
        role_name: updatedData.position,
      }

      this.UPDATE_USER_PROFILE(profilePayload);
      // 2. ກະກຽມ ແລະ ສະແດງ Success Dialog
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

        //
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
/* style ບໍ່ມີການປ່ຽນແປງ */
.position-relative { position: relative; }
.position-absolute { position: absolute; }
.text-grey { color: #6b7280; }
.d-none { display: none; }
.allDiv { display: flex; border-radius: 20px; width: 100%; max-height: 75vh; overflow-y: auto; }
</style>
