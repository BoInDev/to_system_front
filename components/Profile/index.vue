<template>
  <div class="allDiv">
    <v-container fluid class="container1">
      <v-card class="pa-12">
        <!-- Header Profile -->
        <v-row align="center" class="mb-6">
          <v-col cols="auto">
            <div style="position: relative; display: inline-block; margin-left: -30px;">
              <v-avatar size="150" color="#f0f0f0"
                style="border-radius: 50%; position: relative; overflow: hidden; cursor: pointer;"
                @click="$refs.fileInput.click()">
               
                <img v-if="preview" :src="preview" style="object-fit: cover; width: 90%; height: 90%;" />

               
                <v-icon v-else size="170" color="#363636" style="line-height: 150px;">
                  mdi-account-circle
                </v-icon>

                
                <input ref="fileInput" type="file" accept="image/*" class="d-none" @change="onFileChange" />
              </v-avatar>


              <v-btn large icon color="#0A5182" class="position-absolute" style="
                bottom: 5px;
                left: 100px;
                background-color: #0A5182;
                color: white;
                border-radius: 50%;
                box-shadow: 0 2px 6px rgba(0,0,0,0.3);
              " @click="$refs.fileInput.click()">
                <v-icon color="white">mdi-pencil-outline</v-icon>
              </v-btn>
            </div>
          </v-col>

          <v-col>
            <h3 class="text-h6">{{ form.firstName }} {{ form.lastName }}</h3>
            <p class="text-subtitle-1">{{ form.position }}</p>
          </v-col>
        </v-row>

        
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
        <br>

       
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
                    <v-select :items="['ຊາຍ', 'ຍິງ']" v-model="editForm.gender" label="ເພດ"></v-select>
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
              <v-btn color="gray" class="btn-cancle" @click="dialogPersonal = false">ຍົກເລີກ</v-btn>
              <v-btn color="white" class="btn-save" text @click="savePersonal">ບັນທຶກ</v-btn>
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
                </v-row>
              </v-container>
            </v-card-text>
            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn color="gray" class="btn-cancle" @click="dialogAddress = false">ຍົກເລີກ</v-btn>
              <v-btn color="white" class="btn-save" text @click="saveAddress">ບັນທຶກ</v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
      </v-card>
    </v-container>
  </div>
</template>

<script>
export default {
  data() {
    return {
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
  background: #0A5182;
  width: 100px;
  height: 200px;
}

.imageProfile {
  align-content: center;
  justify-content: center;
  text-align: center;
  margin-top: 100px;
}
</style>
