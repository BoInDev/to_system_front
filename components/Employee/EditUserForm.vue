<template>
  <!-- 1. เปลี่ยน :value="dialog" เป็น :value="value" เพื่อรับค่าจาก v-model -->
  <!--    และ @input="close" เพื่อส่ง event กลับไปเมื่อมีการเปลี่ยนแปลง -->
  <v-dialog :value="value" @input="close" max-width="500px" persistent>
    <v-card>
      <v-card-title class="text-h5 justify-center" style="color: #333;">
        ແກ້ໄຂຂໍ້ມູນພະນັກງານ
      </v-card-title>

      <v-card-text class="pt-4">
        <v-form>
          <!-- ເອົາ label="ຊື່" ອອກ -->
          <v-text-field
            v-model="editableUser.firstName"
            outlined
            dense
            prepend-inner-icon="mdi-account"
          ></v-text-field>
          <!-- ເອົາ label="ນາມສະກຸນ" ອອກ -->
          <v-text-field
            v-model="editableUser.lastName"
            outlined
            dense
            prepend-inner-icon="mdi-account"
          ></v-text-field>
          <!-- ເອົາ label="ຕຳແໜ່ງ" ອອກ -->
          <v-text-field
            v-model="editableUser.position"
            outlined
            dense
          ></v-text-field>
        </v-form>
      </v-card-text>

      <v-card-actions class="pa-4">
        <v-spacer></v-spacer>
        <v-btn
          depressed
          color="grey lighten-2"
          @click="onCancel"
          style="width: 120px;"
        >
          <span style="color: #333;">ຍົກເລີກ</span>
        </v-btn>
        <v-btn
          depressed
          dark
          color="#004D8C"
          @click="onSave"
          style="width: 120px;"
        >
          ບັນທຶກ
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  props: {
    // 2. เปลี่ยนชื่อ prop จาก "dialog" เป็น "value" ให้ตรงตามมาตรฐานของ v-model
    value: {
      type: Boolean,
      required: true
    },
    user: {
      type: Object,
      default: () => null
    }
  },
  data() {
    return {
      editableUser: {
        id: null,
        firstName: '',
        lastName: '',
        position: ''
      }
    }
  },
  watch: {
    user(newUser) {
      if (newUser) {
        const nameParts = newUser.name ? newUser.name.split(' ') : ['', ''];
        this.editableUser = {
          id: newUser.id,
          firstName: nameParts[0] || '',
          lastName: nameParts.slice(1).join(' ') || '',
          position: newUser.position || ''
        }
      } else {
        this.editableUser = { id: null, firstName: '', lastName: '', position: '' }
      }
    }
  },
  methods: {
    // 3. สร้าง method สำหรับปิด dialog โดยการ emit 'input' event
    // ซึ่งเป็น event ที่ v-model รอรับฟังอยู่
    close() {
      this.$emit('input', false);
    },
    onSave() {
      const updatedUser = {
        ...this.editableUser,
        name: `${this.editableUser.firstName} ${this.editableUser.lastName}`.trim()
      };
      delete updatedUser.firstName;
      delete updatedUser.lastName;

      this.$emit('save', updatedUser);
      this.close(); // เรียก method เพื่อปิด Dialog
    },
    onCancel() {
      this.$emit('cancel');
      this.close(); // เรียก method เพื่อปิด Dialog
    }
  }
}
</script>

<style scoped>
.v-card-title {
  font-weight: bold;
}
.v-btn {
  font-weight: bold;
  text-transform: none;
}
</style>
