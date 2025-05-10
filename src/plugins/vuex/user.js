import axios from "axios";

export default {
    actions: {
        fetchToken(context, data) {
            return new Promise((resolve, reject) =>{
                axios.post('http://localhost:8505/api/users/auth', data)
                    .then((response) => {
                        localStorage.setItem('token', response.data.token)
                        context.commit('setToken', response.data.token)
                        resolve(response)
                    })
                    .catch((error) => {
                        reject(error)
                    })
            })
        },
    },
    mutations: {
        updateToken(state, token) {
            localStorage.setItem('token', token)
            state.token = token
        },
    },
    state: {
        token: localStorage.getItem('token')
    },
    getters: {
        getToken(state) {
            return state.token
        }
    }
}