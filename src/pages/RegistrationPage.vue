<script>
import {mapActions} from "vuex";

export default {
    name: "LoginPage",
    methods: {
        ...mapActions(['fetchToken', 'createUser']),
        addUser() {
            this
                .createUser(this.form)
                .then(() => {
                    console.log('Registration worked')
                    this.login()
                })
        },
        login() {
            this
                .fetchToken({email: this.form.email, password: this.form.password})
                .then(() => {
                    this.$router.push('/')
                })
                .catch(() => {
                    console.log('Error in registration')
                })
        }
    },
    data() {
        return {
            form: {
                email: "",
                password: "",
                age: "",
            }
        }
    }
}
</script>

<template>
    <form class="col-6" @submit.prevent="addUser">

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
        <div class="mb-3">
            <label for="exampleInputAge1" class="form-label">Age</label>
            <input
                type="number"
                class="form-control"
                id="exampleInputAge1"
                v-model="form.age"
            >
        </div>
        <button type="submit" class="btn btn-primary me-2">Sign up</button>
        <router-link to="/login">
            <button type="submit" class="btn btn-danger">Back</button>
        </router-link>
    </form>
</template>

<style scoped>

</style>