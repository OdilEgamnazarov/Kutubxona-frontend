<template>
    <div class="row">
        <div v-for="book of getBooks" v-bind:key="book.id"
            class="col-12 col-sm-6 col-lg-4 col-xl-3 mb-3">
            <div class="card">
                <img v-if="book.picture" v-bind:src="'http://localhost:8505' + book.picture.contentUrl"
                     class="card-img-top" alt="...">
                <div class="card-body">
                    <h5 class="card-title">{{ book.name }}</h5>
                    <p class="card-text">{{ book.description }}</p>
                    <router-link :to="'/book-info/' + book.id" class="btn btn-primary">O'qish</router-link>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import {mapActions, mapGetters} from "vuex";

export default {
    computed: {
        ...mapGetters(['getBooks'])
    },
    methods: {
        ...mapActions(['fetchBooks'])
    },
    mounted() {
        this.fetchBooks(this.$route.params.id)
    },
    watch: {
        '$route.params.id'() {
            console.log(this.$route.params.id)
            this.fetchBooks(this.$route.params.id, 'mount')
        }
    }
}

</script>

<style scoped>

</style>