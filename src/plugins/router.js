import HomePage from "@/pages/HomePage.vue";
import { createRouter, createWebHistory } from "vue-router";

const routes = [
    {
        path: '/',
        component: HomePage
    },
    {
        path: '/book-info',
        component: () => import("@/pages/BookInfoPage.vue")
    },
    {
        path: '/login',
        component: ()  => import("@/pages/LoginPage.vue")
    },
    {
        path: '/registration',
        component: ()  => import("@/pages/RegistrationPage.vue")
    },
]

export default createRouter({
    history: createWebHistory(),
    routes
})
