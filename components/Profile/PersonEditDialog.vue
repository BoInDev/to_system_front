<template>
  <v-dialog :value="value" @input="$emit('input', $event)" max-width="600px" persistent>
    <v-card>
      <v-card-title>
        <span class="text-h6">ແກ້ໄຂຂໍ້ມູນສ່ວນຕົວ</span>
      </v-card-title>

      <v-card-text>
        <v-container>
          <v-row>
            <!-- Loop ຍັງຄືເກົ່າ ແຕ່ personalFields ບໍ່ມີ 'position' ແລ້ວ -->
            <v-col v-for="field in personalFields" :key="field.key" cols="12" sm="6">
              <v-select
                v-if="field.type === 'select'"
                v-model="editForm[field.key]"
                :items="field.items"
                :label="field.label"
                outlined dense
              />
              <v-text-field
                v-else
                v-model="editForm[field.key]"
                :label="field.label"
                outlined dense
              />
            </v-col>
          </v-row>
        </v-container>
      </v-card-text>

      <v-card-actions>
        <v-spacer />
        <v-btn text color="grey darken-1" @click="close">ຍົກເລີກ</v-btn>
        <v-btn color="primary" :loading="isSaving" @click="save">ບັນທຶກ</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
// ເອົາ mapGetters ອອກ ເພາະບໍ່ໄດ້ໃຊ້ getters ຈາກ roles ແລ້ວ
import { mapActions } from 'vuex';

export default {
  name: 'PersonEditDialog',
  props: {
    value: Boolean,
    initialData: Object,
  },
  data: () => ({
    editForm: {},
    isSaving: false,
  }),
  computed: {
    // ບໍ່ຈຳເປັນຕ້ອງໃຊ້ mapGetters ສຳລັບ roles ອີກຕໍ່ໄປ
    personalFields() {
      return [
        { key: 'firstName', label: 'ຊື່' },
        { key: 'lastName', label: 'ນາມສະກຸນ' },
        { key: 'gender', label: 'ເພດ', type: 'select', items: ['ຊາຍ', 'ຍິງ'] },
        { key: 'phone', label: 'ເບີໂທ' },
      ];
    },
  },
  watch: {
    value(isOpen) {
      if (isOpen) {
        this.editForm = { ...this.initialData };
        // ບໍ່ຈຳເປັນຕ້ອງ fetchRoles() ອີກຕໍ່ໄປ
      }
    },
  },
  methods: {
    ...mapActions({
      updateEmployee: 'employees/update',
    }),
    close() {
      this.$emit('input', false);
    },
    async save() {
      if (!this.initialData?.employee_id) return alert('ບໍ່ພົບ ID ຂອງພະນັກງານ');

      this.isSaving = true;
      // ບໍ່ຈຳເປັນຕ້ອງຊອກຫາ role_id ອີກຕໍ່ໄປ

      const payload = {
        employee_id: this.initialData.employee_id,
        first_name: this.editForm.firstName,
        last_name: this.editForm.lastName,
        phone_number: this.editForm.phone,
        gender_id: this.editForm.gender === 'ຊາຍ' ? 1 : 2,
      };

      try {
        const success = await this.updateEmployee(payload);
        if (success) {
          this.$emit('save', this.editForm);
          this.close();
        } else {
          alert(this.$store.state.employees.updateError || 'ບັນທຶກບໍ່ສຳເລັດ');
        }
      } finally {
        this.isSaving = false;
      }
    },
  },
};
</script>
