<template>
    <v-dialog v-model="show" max-width="800px" persistent>
        <v-card>
            <v-card-title>
                <span class="text-h6">ລາຍການຊົ່ວໂມງ OT</span>
                <v-spacer></v-spacer>
                <v-btn icon @click="closeDialog">
                    <v-icon>mdi-close</v-icon>
                </v-btn>
            </v-card-title>

            <v-card-text>
                <v-data-table :headers="headers" :items="rows" class="elevation-1" hide-default-footer>
                    <template #item-time="{ item }">
                        {{ item.time }}
                    </template>
                    <template #item-hours="{ item }">
                        {{ item.hours }} ຊົ່ວໂມງ
                    </template>
                </v-data-table>
            </v-card-text>
        </v-card>
    </v-dialog>
</template>

<script>
export default {
    name: "ViewOtTime",
    props: {
        modelValue: {
            type: Boolean,
            default: undefined,
        },
        value: {
            type: Boolean,
            default: undefined,
        },
        otData: {
            type: Array,
            default: () => [
                { name: "ເພັດສີມູ", start: "18:00", end: "21:00", hours: 3 },
                { name: "ລິຕ້າ", start: "18:00", end: "21:00", hours: 6 },
                { name: "Meena", start: "18:00", end: "21:00", hours: 3 },
                { name: "ທະມູນທອງ", start: "18:00", end: "21:00", hours: 9 },
                { name: "ສີສີມພອນ", start: "18:00", end: "21:00", hours: 9 },
                { name: "ສອນສັກສີດ", start: "18:00", end: "21:00", hours: 9 },
                { name: "ຫັດໃຈ", start: "18:00", end: "21:00", hours: 9 },
            ],
        },
    },
    computed: {
        rows() {
            return (this.otData || []).map(r => ({
                name: r.name,
                time: r.start && r.end ? `${r.start} - ${r.end}` : (r.time || ""),
                hours: r.hours,
            }));
        },
        show: {
            get() {
                return this.modelValue !== undefined ? this.modelValue : this.value;
            },
            set(value) {
                this.$emit("update:modelValue", value);
                this.$emit("input", value);
            },
        },
        headers() {
            return [
                { text: "ຊື່ ແລະນາມສະກຸນ", value: "name" },
                { text: "ຊ່ວງໂມງເຂົ້າກັບອອກ", value: "time" },
                { text: "ຈຳນວນຊົ່ວໂມງ", value: "hours" },
            ];
        },
    },
    methods: {
        closeDialog() {
            this.show = false;
        },
    },
};
</script>

<style scoped>
/* ปรับสไตล์ถ้าต้องการ */
</style>
