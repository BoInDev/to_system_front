<template>
    <div>
        <v-container fluid>
            <div class="mt-15" >
                <!-- {{ items }} -->

                <div>
                    <v-text-field v-model="image" label="image" placeholder="image" outlined />
                    <v-text-field v-model="title1" label="title" placeholder="title" outlined />
                    <v-text-field v-model="stock" label="stock" placeholder="stock" outlined />
                    <v-text-field v-model="price" label="price" placeholder="price" outlined />

                    <v-btn @click="add">
                        add
                    </v-btn>
                </div>






                <div v-for="(item, i) in items" :key="i">
                    {{ i + 1 }} {{ item?.img || " no data" }}
                    <h1>product</h1>
                    <!-- <v-img :src="item?.img" width="200px" height="200px" /> -->

                </div>



                <div>
                    <v-dialog width="500px" v-model="dialog">
                        <v-card>
                            <v-card-text>
                                Success

                            </v-card-text>
                        </v-card>
                    </v-dialog>
                </div>


            </div>
        </v-container>
    </div>

</template>

<script>
// import {mapActions} from vuex
export default {

    data() {
        return {
            dialog: false,
            image: "",
            title1: "",
            stock: "",
            price: "",
        }
    },
    async fetch({ store }) {
        await store.dispatch("products/fetchProduct")
    },

    computed: {
        items() {
            return this.$store.getters["products/items"]
        },
        // loading() {
        //     return this.$store.getters["products/loading"]
        // }
    },
    methods: {



        async add() {
            console.log('jk');
            const payload = {

                "datum": {
                    img: this.image,
                    title: this.title1,
                    stock: this.stock,
                    price: this.price
                }
            }

            try {
                await this.$store.dispatch('add/createProduct', payload)
                this.dialog = true
                // alert('Cart created!')
            } catch (e) {
                console.error(e)
            }
        }


    }

}
</script>

<style lang="scss" scoped></style>