import axios from "axios";

export default {
    actions: {
        createUser(context, data) {
            return new Promise((resolve, reject) => {
                axios
                    .post('http://localhost:8505/api/users/create', data)
                    .then((response) => {
                        console.log('User created')
                        console.log(response)

                        let data = {
                            id: response.data.id,
                            email: response.data.email,
                            age: response.data.age
                        }

                        context.commit('updateUser', data)
                        resolve()
                    })
                    .catch(error => {
                        console.log('Xato yuz berdi:', error.response ? error.response.status : error.massage);
                        reject(error)
                    })
            })
        }
    },
    mutations: {
        updateUser(state, data) {
            state.data = data
        }
    },
    state: {
        data: {
            id: null,
            email: ""
        }
    },
    getters: {
        getUser(state) {
            return state.data

        }
    }
}