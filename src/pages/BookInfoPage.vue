<template>
    <div class="col-12 col-md-8 col-xl-9">
        <h1>{{getBook.name}}</h1>
        <p>
            {{getBook.text}}
        </p>
    </div>
</template>

<script>
import {mapActions, mapGetters} from "vuex";
export default {
    name: "BookInfoPage",
    computed: {
        ...mapGetters(['getBook']),
    },
    methods: {
        ...mapActions(['fetchBook'])
    },
    mounted() {
        this.fetchBook(this.$route.params.bookId)
        console.log(this.$route.params.bookId, 'mount')
    }
}
</script>

<style scoped>

</style>