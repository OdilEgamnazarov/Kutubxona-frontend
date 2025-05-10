import axios from "./axios";

export default {
    actions: {
        fetchCategories(context) {
            return new Promise((resolve, reject) => {
                axios
                    .get('http://localhost:8505/api/categories')
                    .then((response) => {
                        console.log('Categories received')
                        console.log(response)

                        let categories = {
                            hydraMember: response.data['member'], // 'hydra:member' emas, 'member' ishlatish kerak
                            totalItems: response.data['totalItems'],
                        };

                        console.log('it is category', categories)

                        context.commit('updateCategories', categories)
                        resolve()
                    })
                    .catch(() => {
                        console.log('Error in receiving categories')
                        reject()
                    })
            })
        }
    },
    mutations: {
        updateCategories(state, categories) {
            state.categories = categories
        }
    },
    state: {
        categories: {
            hydraMember: [],
            totalItems: 0,
        }
    },
    getters: {
        getCategories(state) {
            return state.categories.hydraMember
        }
    }
}