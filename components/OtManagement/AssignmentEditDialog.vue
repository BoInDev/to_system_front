<template>
  <v-dialog :value="value" @input="onInput" max-width="350px" persistent>
    <v-card>
      <v-card-title class="text-h6">
        ເລືອກພະນັກງານ
      </v-card-title>
      <v-card-text class="pt-4">
        <v-radio-group v-model="selectedEmployee" column>
          <v-radio v-for="(user, idx) in userList" :key="user.id || `user-${idx}`"
            :label="getFirstName(user.first_name || user.name || user.full_name)" :value="user.id"></v-radio>
        </v-radio-group>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn text @click="closeDialog">
          ຍົກເລີກ
        </v-btn>
        <v-btn color="primary" depressed @click="save">
          ບັນທຶກ
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
import { mapActions, mapState } from 'vuex';

export default {
  name: 'AssignmentEditDialog',
  props: {
    // สำหรับ v-model
    value: {
      type: Boolean,
      required: true,
    },
    initialEmployee: {
      type: [String, Number, Object],
      default: null,
    },
    // รายชื่อพนักงานทั้งหมด
    employees: {
      type: Array,
      required: true,
    },
  },
  data() {
    return {
      // state ภายในสำหรับเก็บค่าที่ user เลือก
      selectedEmployee: null,
    };

  },
  computed: {
    ...mapState("manage_ot", ['userList']),

    selectedEmployeeName() {
      if (this.selectedEmployee == null) return '';
      const list = Array.isArray(this.userList) ? this.userList : [];
      const user = list.find((u) => u && u.id === this.selectedEmployee);
      return user ? (user.first_name || user.name || user.full_name || '') : '';
    }
  },
  watch: {
    // เมื่อ dialog เปิด, ให้ตั้งค่าเริ่มต้น
    value: {
      handler(isOpen) {
        if (isOpen) {
          const init = this.initialEmployee;
          if (init && typeof init === 'object') {
            this.selectedEmployee = init.id != null ? init.id : null;
          } else if (typeof init === 'string' || typeof init === 'number') {
            this.selectedEmployee = init;
          } else {
            this.selectedEmployee = null;
          }
        }
      },
    },
  },
  async mounted() {
    await this.getDropdownUser();

  },
  methods: {

    ...mapActions("manage_ot", ['getDropdownUser']),

    onInput(event) {
      this.$emit('input', event);
    },
    closeDialog() {
      this.$emit('input', false);
    },
    getFirstName(fullName) {
      if (!fullName) return '';
      return fullName.split(' ')[0];
    },
    save() {
      // ส่ง event 'save' กลับไปพร้อมกับชื่อพนักงานที่เลือก
      this.$emit('save',
        {
          id: this.selectedEmployee,
          name: this.selectedEmployeeName,
        }
      );
      this.closeDialog();
    },
  },
};
</script>
