<template>
  <!-- Template ບໍ່ມີການປ່ຽນແປງ -->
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
    initialData: { type: Object, required: true },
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
      // ປ່ຽນ itemValue ຂອງ position ເປັນ role_name ເພື່ອໃຫ້ສະແດງຜົນຖືກຕ້ອງ
      // ແຕ່ຕອນສົ່ງຂໍ້ມູນຍັງສົ່ງ role_id ຢູ່
      return [
        { key: 'firstName', label: 'ຊື່ (First Name)' },
        { key: 'lastName', label: 'ນາມສະກຸນ (Last Name)' },
        { key: 'gender', label: 'ເພດ (Gender)', type: 'select', items: ['ຊາຍ', 'ຍິງ'] },
        { key: 'phone', label: 'ເບີໂທ (Phone)' },
        {
          key: 'position', // ຕົວປ່ຽນນີ້ຈະເກັບ role_name
          label: 'ຕຳແໜ່ງ (Position)',
          type: 'select',
          items: this.positions,
          itemText: 'role_name',
          itemValue: 'role_name', // ປ່ຽນເປັນ role_name ເພື່ອໃຫ້ v-model ເກັບຊື່ຕຳແໜ່ງ
        },
      ];
    },
  },
  watch: {
    value(isOpen) {
      if (isOpen) {
        // ສຳເນົາຂໍ້ມູນເພື່ອບໍ່ໃຫ້ກະທົບກັບ component ແມ່ໂດຍກົງ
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
        alert('ເກີດຂໍ້ຜິດພາດ: ບໍ່ພົບ ID ຂອງພະນັກງານ');
        return;
      }

      this.isSaving = true;

      // ຊອກຫາ role_id ຈາກຊື່ຕຳແໜ່ງທີ່ເລືອກ
      const selectedRole = this.positions.find(role => role.role_name === this.editForm.position);

      const payload = {
        employee_id: this.initialData.employee_id,
        first_name: this.editForm.firstName,
        last_name: this.editForm.lastName,
        phone_number: this.editForm.phone,
        gender_id: this.editForm.gender === 'ຊາຍ' ? 1 : 2,
        role_id: selectedRole ? selectedRole.role_id : null, // ໃຊ້ role_id ທີ່ຊອກໄດ້
      };

      try {
        const success = await this.updateEmployee(payload);
        if (success) {
          // ✅ ສົ່ງຂໍ້ມູນທີ່ອັບເດດແລ້ວກັບໄປຫາ Component ແມ່
          this.$emit('save', this.editForm);
          this.close();
        } else {
          // ຖ້າຜິດພາດ, ຍັງສະແດງ alert ຄືເກົ່າ
          const errorMessage = this.$store.state.employees.updateError || 'ເກີດຂໍ້ຜິດພາດໃນການບັນທຶກຂໍ້ມູນ';
          alert(errorMessage);
        }
      } catch (error) {
        console.error('An unexpected error occurred during save:', error);
        alert('ເກີດຂໍ້ຜິດພາດທີ່ບໍ່ຄາດຄິດ');
      } finally {
        this.isSaving = false;
      }
    },
  },
};
</script>
