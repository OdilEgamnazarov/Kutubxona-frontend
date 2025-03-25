import axios from "axios";

export default  {
    actions: {
        fetchToken(context, data) {
            return new Promise( (resolve, reject) => {
                axios
                    .post( 'http://localhost:8505/api/users/auth', data)
                    .then((response )  => {
                        console.log('Token olindi')
                        console.log(response)

                        context.commit('updateToken', response.data.token)
                        resolve()
                    })
                    .catch(() => {
                        console.log('token olishda xatolik yuz berdi')
                        reject()
                    })
                    .finally( () => {
                        console.log('Finally har doim ishlaydi')
                    })
            })
        },
    },
    mutations: {
        updateToken(state, token) {
            state.token = token
        }
    },
    state: {
        token: null
    },
    getters: {
        getToken(state) {
            return state.token
        }
    }
}