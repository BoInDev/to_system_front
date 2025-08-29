<template>
  <div class="allDiv">
    <v-container fluid class="container1">
      <v-card class="pa-12">
        <!-- Header Profile -->
        <v-row align="center" class="mb-6">
          <v-col cols="auto">
            <div
              style="
                position: relative;
                display: inline-block;
                margin-left: -30px;
              "
            >
              <v-avatar
                size="150"
                color="#f0f0f0"
                style="
                  border-radius: 50%;
                  position: relative;
                  overflow: hidden;
                  cursor: pointer;
                "
                @click="$refs.fileInput.click()"
              >
                <img
                  v-if="preview"
                  :src="preview"
                  style="object-fit: cover; width: 90%; height: 90%"
                />

                <v-icon
                  v-else
                  size="170"
                  color="#363636"
                  style="line-height: 150px"
                >
                  mdi-account-circle
                </v-icon>

                <input
                  ref="fileInput"
                  type="file"
                  accept="image/*"
                  class="d-none"
                  @change="onFileChange"
                />
              </v-avatar>

              <v-btn
                large
                icon
                color="#0A5182"
                class="position-absolute"
                style="
                  bottom: 5px;
                  left: 100px;
                  background-color: #0a5182;
                  color: white;
                  border-radius: 50%;
                  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
                "
                @click="$refs.fileInput.click()"
              >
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
          <v-btn small outlined color="#0A5182" @click="openPersonalDialog">
            <v-icon left>mdi-pencil</v-icon>ແກ້ໄຂ
          </v-btn>
        </v-row>

        <v-row>
          <v-col cols="12" sm="6">
            <span class="text-grey">ຊື່</span>
            <p>{{ form.firstName }}</p>
          </v-col>
          <v-col cols="12" sm="6">
            <span class="text-grey">ນາມສະກຸນ</span>
            <p>{{ form.lastName }}</p>
          </v-col>
          <v-col cols="12" sm="6">
            <span class="text-grey">ເພດ</span>
            <p>{{ form.gender }}</p>
          </v-col>
          <v-col cols="12" sm="6">
            <span class="text-grey">ເບີໂທ</span>
            <p>{{ form.phone }}</p>
          </v-col>
          <v-col cols="12" sm="6">
            <span class="text-grey">ຕຳແໜ່ງ</span>
            <p>{{ form.position }}</p>
          </v-col>
        </v-row>

        <v-divider class="my-4"></v-divider>

        <!-- Address -->
        <v-row justify="space-between" align="center" class="mb-3">
          <span class="text-subtitle-1 font-weight-bold">ຂໍ້ມູນທີ່ຢູ່</span>
          <v-btn small outlined color="#0A5182" @click="openAddressDialog">
            <v-icon left>mdi-pencil</v-icon>ແກ້ໄຂ
          </v-btn>
        </v-row>

        <v-row>
          <v-col cols="12" sm="6">
            <span class="text-grey">ບ້ານ</span>
            <p>{{ form.address.village }}</p>
          </v-col>
          <v-col cols="12" sm="6">
            <span class="text-grey">ເມືອງ</span>
            <p>{{ form.address.district }}</p>
          </v-col>
          <v-col cols="12" sm="6">
            <span class="text-grey">ແຂວງ</span>
            <p>{{ form.address.province }}</p>
          </v-col>
        </v-row>

        <!-- Dialogs -->
        <v-dialog v-model="dialogPersonal" max-width="600px">
          <v-card>
            <v-card-title>
              <span class="text-h6">ແກ້ໄຂຂໍ້ມູນສ່ວນຕົວ</span>
            </v-card-title>
            <v-card-text>
              <v-container>
                <v-row>
                  <v-col cols="12" sm="6">
                    <v-text-field
                      v-model="editForm.firstName"
                      label="ຊື່"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="12" sm="6">
                    <v-text-field
                      v-model="editForm.lastName"
                      label="ນາມສະກຸນ"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="12" sm="6">
                    <v-select
                      :items="['ຊາຍ', 'ຍິງ']"
                      v-model="editForm.gender"
                      label="ເພດ"
                    ></v-select>
                  </v-col>
                  <v-col cols="12" sm="6">
                    <v-text-field
                      v-model="editForm.phone"
                      label="ເບີໂທ"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="12" sm="6">
                    <v-text-field
                      v-model="editForm.position"
                      label="ຕຳແໜ່ງ"
                    ></v-text-field>
                  </v-col>
                </v-row>
              </v-container>
            </v-card-text>
            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn
                color="gray"
                class="btn-cancle"
                @click="dialogPersonal = false"
                >ຍົກເລີກ</v-btn
              >
              <v-btn color="white" class="btn-save" text @click="savePersonal"
                >ບັນທຶກ</v-btn
              >
            </v-card-actions>
          </v-card>
        </v-dialog>

        <!-- ในไฟล์ .vue ของคุณ ให้หา v-dialog ที่มี v-model="dialogAddress" แล้วแทนที่ด้วยโค้ดด้านล่างนี้ -->

        <v-dialog v-model="dialogAddress" max-width="600px">
          <v-card>
            <v-card-title>
              <span class="text-h6">ແກ້ໄຂຂໍ້ມູນທີ່ຢູ່</span>
            </v-card-title>
            <v-card-text>
              <v-container>
                <v-row>
                  <!-- Province Dropdown -->
                  <v-col cols="12">
                    <v-autocomplete
                      v-model="editAddressForm.province"
                      :items="provinces"
                      item-text="name"
                      item-value="name"
                      label="ແຂວງ"
                      outlined
                      dense
                    ></v-autocomplete>
                  </v-col>
                  <!-- District Dropdown -->
                  <v-col cols="12">
                    <v-autocomplete
                      v-model="editAddressForm.district"
                      :items="districts"
                      :disabled="!editAddressForm.province"
                      item-text="name"
                      item-value="name"
                      label="ເມືອງ"
                      outlined
                      dense
                    ></v-autocomplete>
                  </v-col>
                  <!-- Village Dropdown -->
                  <v-col cols="12">
                    <v-autocomplete
                      v-model="editAddressForm.village"
                      :items="villages"
                      :disabled="!editAddressForm.district"
                      item-text="name"
                      item-value="name"
                      label="ບ້ານ"
                      outlined
                      dense
                    ></v-autocomplete>
                  </v-col>
                </v-row>
              </v-container>
            </v-card-text>
            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn color="grey darken-1" text @click="dialogAddress = false"
                >ຍົກເລີກ</v-btn
              >
              <v-btn color="primary" @click="saveAddress">ບັນທຶກ</v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
      </v-card>
    </v-container>
  </div>
</template>

<script>
import { mapState } from "vuex";

// --- ข้อมูลจำลองสำหรับ Dropdowns ---
// ในแอปพลิเคชันจริง ข้อมูลนี้ควรมาจาก API
const addressData = {
  ນະຄອນຫຼວງວຽງຈັນ: {
    ສີສັດຕະນາກ: ["ທົ່ງພານທອງ", "ດອນຈັນ", "ໂພນສະຫວ່າງ"],
    ຈັນທະບູລີ: ["ຫາຍໂສກ", "ອານຸ", "ສີຫອມ"],
  },
  ຫຼວງພະບາງ: {
    ຫຼວງພະບາງ: ["ວັດໜອງ", "ວັດແສນ", "ຊຽງທອງ"],
    ຊຽງເງິນ: ["ບ້ານລາດ", "ບ້ານ ແສນຫຼວງ", "ບ້ານ ພູແກ້ວ"],
  },
};
// ------------------------------------

export default {
  data() {
    return {
      preview: null,
      file: null,
      dialogPersonal: false,
      dialogAddress: false,
      form: {
        firstName: "",
        lastName: "",
        gender: "",
        phone: "",
        position: "",
        address: {
          village: "ທົ່ງພານທອງ", // ตัวอย่างข้อมูลเริ่มต้น
          district: "ສີສັດຕະນາກ",
          province: "ນະຄອນຫຼວງວຽງຈັນ",
        },
      },
      editForm: {},
      editAddressForm: {
        village: null,
        district: null,
        province: null,
      },

      // Data for dropdowns
      provinces: [],
      districts: [],
      villages: [],
    };
  },
  computed: {
    ...mapState("authUser", ["user"]),
  },
  watch: {
    // เมื่อมีการเลือก "แขวง"
    "editAddressForm.province"(newProvince) {
      // ล้างค่าเมืองและบ้านเดิม
      this.editAddressForm.district = null;
      this.editAddressForm.village = null;
      this.districts = [];
      this.villages = [];

      if (newProvince) {
        // ดึงรายชื่อเมืองของแขวงที่เลือก
        this.districts = Object.keys(addressData[newProvince] || {}).map(
          (name) => ({ name })
        );
      }
    },
    // เมื่อมีการเลือก "เมือง"
    "editAddressForm.district"(newDistrict) {
      // ล้างค่าบ้านเดิม
      this.editAddressForm.village = null;
      this.villages = [];

      if (newDistrict && this.editAddressForm.province) {
        // ดึงรายชื่อบ้านของเมืองที่เลือก
        const villagesOfDistrict =
          addressData[this.editAddressForm.province][newDistrict] || [];
        this.villages = villagesOfDistrict.map((name) => ({ name }));
      }
    },
  },
  mounted() {
    if (this.user) {
      this.form.firstName = this.user.first_name;
      this.form.lastName = this.user.last_name || "";
      this.form.position = this.user.role_name || "";
      this.form.phone = this.user.phone || "2012345678";
      this.form.gender = this.user.gender || "ຊາຍ";
      // สามารถกำหนดค่าที่อยู่เริ่มต้นจาก user object ได้ที่นี่
      // this.form.address.province = this.user.province || "ນະຄອນຫຼວງວຽງຈັນ"
    }
    // โหลดรายชื่อแขวงทั้งหมดเมื่อ component ถูกสร้าง
    this.fetchProvinces();
  },
  methods: {
    fetchProvinces() {
      // ในความเป็นจริง ควรเป็นการเรียก API เช่น this.$axios.get('/api/provinces')
      // นี่คือข้อมูลจำลอง
      this.provinces = Object.keys(addressData).map((name) => ({ name }));
    },
    onFileChange(event) {
      const file = event.target.files[0];
      if (file && file.type.startsWith("image/")) {
        this.file = file;
        this.preview = URL.createObjectURL(file);
      }
    },
    openPersonalDialog() {
      this.editForm = { ...this.form };
      this.dialogPersonal = true;
    },
    savePersonal() {
      Object.assign(this.form, this.editForm);
      this.dialogPersonal = false;
    },
    openAddressDialog() {
      // คัดลอกข้อมูลที่อยู่ปัจจุบันไปที่ฟอร์มแก้ไข
      this.editAddressForm = { ...this.form.address };
      this.dialogAddress = true;
    },
    saveAddress() {
      // บันทึกข้อมูลที่แก้ไขกลับไปที่ฟอร์มหลัก
      this.form.address = { ...this.editAddressForm };
      this.dialogAddress = false;
    },
  },
};
</script>

<style scoped>
.position-relative {
  position: relative;
}
.position-absolute {
  position: absolute;
}
.text-grey {
  color: #6b7280;
}
.d-none {
  display: none;
}
.allDiv {
  display: flex;
  border-radius: 20px;
  width: 100%;
  max-height: 75vh;
  overflow-y: auto;
}
.btn-cancle {
  background: black;
  width: 100px;
  height: 200px;
}
.btn-save {
  background: #0a5182;
  width: 100px;
  height: 200px;
}
</style>
