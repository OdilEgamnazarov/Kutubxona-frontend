<script>

import {mapActions, mapGetters} from "vuex";

export default {
    computed: {
        ...mapGetters(['getCategories'])
    },
    methods: {
        ...mapActions(['fetchCategories'])
    },
    mounted() {
        this.fetchCategories()
    }
}
</script>

<template>
    <div class="col-12 col-md-2">
        <div class="list-group">
            <router-link
                v-for="category of getCategories"
                v-bind:key="category.id"
                :to="'/categories/' + category.id"
                href="#"
                class="list-group-item list-group-item-action"
                >
                {{category.name}}
            </router-link>
        </div>
    </div>
</template>

<style scoped>

</style>