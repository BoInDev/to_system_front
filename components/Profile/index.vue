<template>
  <v-container class="pa-6" max-width="600px">
    <v-card class="pa-4">
      <!-- Header Profile -->
      <v-row align="center" class="mb-6">
        <v-col cols="auto">
          <div style="position: relative; display: inline-block;">
            <v-avatar size="110" style="border: 3px solid gray; border-radius: 50%;">
              <img :src="preview || defaultAvatar" alt="Avatar" />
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
              color="blue"
              class="position-absolute"
              style="
                bottom: -4px;
                left: 65px;
                background-color: blue;
                color: white;
                border-radius: 50%;
                box-shadow: 0 2px 6px rgba(0,0,0,0.3);
              "
              @click="$refs.fileInput.click()"
            >
              <v-icon small>mdi-pencil-outline</v-icon>
            </v-btn>
          </div>
        </v-col>

        <v-col>
          <h3 class="text-h6">{{ form.firstName }} {{ form.lastName }}</h3>
          <p class="text-subtitle-1">{{ form.position }}</p>
        </v-col>
      </v-row>

      <!-- ข้อมูลส่วนตัว -->
      <v-row justify="space-between" align="center" class="mb-3">
        <span class="text-subtitle-1 font-weight-bold">ຂໍ້ມູນສ່ວນຕົວ</span>
        <v-btn small outlined color="blue" @click="openPersonalDialog">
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

      <!-- ข้อมูลที่อยู่ -->
      <v-row justify="space-between" align="center" class="mb-3">
        <span class="text-subtitle-1 font-weight-bold">ຂໍ້ມູນທີ່ຢູ່</span>
        <v-btn small outlined color="blue" @click="openAddressDialog">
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
        <v-col cols="12" sm="6">
          <span class="text-grey">ປະເທດ</span>
          <p>{{ form.address.country }}</p>
        </v-col>
      </v-row>

      <!-- Dialog Personal -->
      <v-dialog v-model="dialogPersonal" max-width="600px">
        <v-card>
          <v-card-title>
            <span class="text-h6">ແກ້ໄຂຂໍ້ມູນສ່ວນຕົວ</span>
          </v-card-title>
          <v-card-text>
            <v-container>
              <v-row>
                <v-col cols="12" sm="6">
                  <v-text-field v-model="editForm.firstName" label="ຊື່"></v-text-field>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-text-field v-model="editForm.lastName" label="ນາມສະກຸນ"></v-text-field>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-select :items="['ຊາຍ','ຍິງ']" v-model="editForm.gender" label="ເພດ"></v-select>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-text-field v-model="editForm.phone" label="ເບີໂທ"></v-text-field>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-text-field v-model="editForm.position" label="ຕຳແໜ່ງ"></v-text-field>
                </v-col>
              </v-row>
            </v-container>
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn small color="red" text @click="dialogPersonal = false">ຍົກເລີກ</v-btn>
            <v-btn small color="green" text @click="savePersonal">ບັນທຶກ</v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>

      <!-- Dialog Address -->
      <v-dialog v-model="dialogAddress" max-width="600px">
        <v-card>
          <v-card-title>
            <span class="text-h6">ແກ້ໄຂຂໍ້ມູນທີ່ຢູ່</span>
          </v-card-title>
          <v-card-text>
            <v-container>
              <v-row>
                <v-col cols="12" sm="6">
                  <v-text-field v-model="editAddressForm.village" label="ບ້ານ"></v-text-field>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-text-field v-model="editAddressForm.district" label="ເມືອງ"></v-text-field>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-text-field v-model="editAddressForm.province" label="ແຂວງ"></v-text-field>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-text-field v-model="editAddressForm.country" label="ປະເທດ"></v-text-field>
                </v-col>
              </v-row>
            </v-container>
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn small color="red" text @click="dialogAddress = false">ຍົກເລີກ</v-btn>
            <v-btn small color="green" text @click="saveAddress">ບັນທຶກ</v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-card>
  </v-container>
</template>

<script>
export default {
  data() {
    return {
      defaultAvatar: "/default-avatar.png",
      preview: null,
      file: null,
      dialogPersonal: false,
      dialogAddress: false,
      form: {
        firstName: "jonhy",
        lastName: "jonhy",
        gender: "ຊາຍ",
        phone: "2012345678",
        position: "UX/UI Designer",
        address: {
          village: "ບ້ານສີນຄໍາ",
          district: "ວຽງຈັນ",
          province: "ຈັນທະບູລີ",
          country: "ລາວ",
        },
      },
      editForm: {},
      editAddressForm: {},
    };
  },
  methods: {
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
      this.editAddressForm = { ...this.form.address };
      this.dialogAddress = true;
    },
    saveAddress() {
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
</style>
