import user from "@/plugins/vuex/user";
import {createStore} from "vuex";
import registration from "@/plugins/vuex/registration";
import book from "@/plugins/vuex/book";
import category from "@/plugins/vuex/category";

export default createStore( {
    modules: {
        user,
        registration,
        book,
        category
    }
})