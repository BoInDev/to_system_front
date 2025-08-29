<template>
  <v-dialog :value="value" @input="$emit('input', $event)" max-width="600px" persistent>
    <v-card>
      <v-card-title><span class="text-h6">ແກ້ໄຂຂໍ້ມູນສ່ວນຕົວ</span></v-card-title>
      <v-card-text>
        <v-container>
          <v-row>
            <v-col v-for="field in personalFields" :key="field.key" cols="12" sm="6">
              <v-select
                v-if="field.type === 'select'"
                :items="field.items"
                v-model="editForm[field.key]"
                :label="field.label"
                outlined
                dense
              ></v-select>
              <v-text-field
                v-else
                v-model="editForm[field.key]"
                :label="field.label"
                outlined
                dense
              ></v-text-field>
            </v-col>
          </v-row>
        </v-container>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="grey darken-1" text @click="close">ຍົກເລີກ</v-btn>
        <v-btn color="primary" @click="save">ບັນທຶກ</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  props: {
    // ใช้ v-model กับ component นี้ได้
    value: {
      type: Boolean,
      required: true,
    },
    // รับข้อมูลเริ่มต้นมาแสดงในฟอร์ม
    initialData: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      editForm: {},
      personalFields: [
        { key: 'firstName', label: 'ຊື່' },
        { key: 'lastName', label: 'ນາມສະກຸນ' },
        { key: 'gender', label: 'ເພດ', type: 'select', items: ['ຊາຍ', 'ຍິງ'] },
        { key: 'phone', label: 'ເບີໂທ' },
        { key: 'position', label: 'ຕຳແໜ່ງ' },
      ],
    };
  },
  watch: {
    // เมื่อ dialog ถูกเปิด (value=true) ให้คัดลอก initialData มาใส่ในฟอร์ม
    value(isOpen) {
      if (isOpen) {
        // ใช้ structuredClone หรือ spread เพื่อสร้าง copy ป้องกันการแก้ไข props โดยตรง
        this.editForm = { ...this.initialData };
      }
    },
  },
  methods: {
    close() {
      this.$emit('input', false); // บอก parent ให้ปิด dialog
    },
    save() {
      this.$emit('save', this.editForm); // ส่งข้อมูลที่แก้ไขแล้วกลับไปให้ parent
      this.close();
    },
  },
};
</script>
