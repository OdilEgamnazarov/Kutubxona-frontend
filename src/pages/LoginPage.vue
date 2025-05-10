<script>
import {mapActions} from "vuex";

export default {
    name: "LoginPage",
    methods: {
        ...mapActions(['fetchToken']),
    auth() {
            console.log('Form sent')

    this
        .fetchToken(this.form)
        .then(() =>{
            this.$router.push('/')
        })
}
    },
    data() {
        return {
            form: {
                email: "",
                password: "",
            }
        }
    }
}
</script>

<template>
    <form class="col-6" @submit.prevent="auth">

        <div class="mb-3">
            <label for="exampleInputEmail1" class="form-label">Login</label>
            <input
                type="email"
                class="form-control"
                id="exampleInputEmail1"
                aria-describedby="emailHelp"
                v-model="form.email"
            >
        </div>
        <div class="mb-3">
            <label for="exampleInputPassword1" class="form-label">Password</label>
            <input
                type="password"
                class="form-control"
                id="exampleInputPassword1"
                v-model="form.password"
            >
        </div>
        <button type="submit" class="btn btn-primary me-2">Login</button>
        <router-link to="/registration">
            <button type="submit" class="btn btn-success">Go to registration</button>
        </router-link>
    </form>
</template>

<style scoped>

</style>