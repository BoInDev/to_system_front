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
                v-model="editForm[field.key]"
                :items="field.items"
                :label="field.label"
                :item-text="field.itemText"
                :item-value="field.itemValue"
                :loading="field.key === 'position' && positionsStatus === 'loading'"
                :error-messages="field.key === 'position' ? positionsError : null"
                :no-data-text="positionsStatus === 'loading' ? 'ກຳລັງໂຫລດ...' : 'ບໍ່ມີຂໍ້ມູນ'"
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
        <v-btn color="primary" :loading="isSaving" @click="save">ບັນທຶກ</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default {
  name: 'PersonEditDialog',
  props: {
    value: { type: Boolean, required: true },
    initialData: { type: Object, required: true }, // จะมี employee_id เสมอ
  },
  data() {
    return {
      editForm: {},
      isSaving: false,
    };
  },
  computed: {
    ...mapGetters({
      positions: 'roles/all',
      positionsStatus: 'roles/status',
      positionsError: 'roles/error',
    }),
    personalFields() {
      return [
        { key: 'firstName', label: 'ຊື່ (First Name)' },
        { key: 'lastName', label: 'ນາມສະກຸນ (Last Name)' },
        { key: 'gender', label: 'ເພດ (Gender)', type: 'select', items: ['ຊາຍ', 'ຍິງ'] },
        { key: 'phone', label: 'ເບີໂທ (Phone)' },
        {
          key: 'position',
          label: 'ຕຳແໜ່ງ (Position)',
          type: 'select',
          items: this.positions,
          itemText: 'role_name',
          itemValue: 'role_id',
        },
      ];
    },
  },
  watch: {
    value(isOpen) {
      if (isOpen) {
        this.editForm = { ...this.initialData };
        this.fetchRoles();
      }
    },
  },
  methods: {
    ...mapActions({
      fetchRoles: 'roles/fetchAll',
      updateEmployee: 'employees/update',
    }),
    close() {
      this.$emit('input', false);
    },
    async save() {
      if (!this.initialData.employee_id) {
        console.error('Save failed: Missing employee_id in initialData prop.');
        alert('เกิดข้อผิดพลาด: ไม่พบ ID ของพนักงาน');
        return;
      }

      this.isSaving = true;
      const payload = {
        employee_id: this.initialData.employee_id,
        first_name: this.editForm.firstName,
        last_name: this.editForm.lastName,
        phone_number: this.editForm.phone,
        gender_id: this.editForm.gender === 'ຊາຍ' ? 1 : 2,
        role_id: this.editForm.position,
      };

      try {
        const success = await this.updateEmployee(payload);
        if (success) {
          this.$emit('save-success');
          this.close();
        } else {
          const errorMessage = this.$store.state.employees.updateError || 'เกิดข้อผิดพลาดในการบันทึกข้อมูล';
          alert(errorMessage);
        }
      } catch (error) {
        console.error('An unexpected error occurred during save:', error);
        alert('เกิดข้อผิดพลาดที่ไม่คาดคิด');
      } finally {
        this.isSaving = false;
      }
    },
  },
};
</script>
