import HomePage from "@/pages/HomePage.vue";
import { createRouter, createWebHistory } from "vue-router";

const routes = [
    {
        path: '/',
        component: HomePage
    },
    {
        path: '/book-info',
        component: () => import("@/pages/BookInfoPage.vue") // "@/" bilan yozish yaxshiroq
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router;
