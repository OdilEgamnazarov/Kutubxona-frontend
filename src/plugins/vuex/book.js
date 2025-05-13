import axios from "./axios";

export default {
    actions: {
        fetchBooks(context, categoryId = null) {
            let categoryUrl = ''

            if (categoryId) {
                categoryUrl = '?category=' + categoryId
            }
            return new Promise((resolve, reject) => {
                axios
                    .get('http://localhost:8505/api/books' + categoryUrl)
                    .then((response) => {
                        console.log('Books received')
                        console.log(response)

                        let books = {
                            hydraMember: response.data.member || [],
                            totalItems: response.data.totalItems || 0,
                        };

                        console.log('it is book', books)

                        context.commit('updateBooks', books)
                        resolve()
                    })
                    .catch(() => {
                        console.log('Error in receiving books')
                        reject()
                    })
            })
        },
        fetchBook(context, bookId) {
            return new Promise((resolve, reject) => {
                axios
                    .get('http://localhost:8505/api/books/' + bookId)
                    .then((response) => {
                        console.log('Book received')
                        console.log(response)

                        let books = {
                            id: response.data.id,
                            name: response.data.name,
                            description: response.data.description,
                            text: response.data.text,
                            category: response.data.category
                        }

                        context.commit('updateBook', books)
                        resolve()
                    })
                    .catch(() => {
                        console.log('Error in receiving book')
                        reject()
                    })
            })
        }
    },
    mutations: {
        updateBooks(state, books) {
            state.books = books
        },
        updateBook(state, book) {
            state.book = book
        }
    },
    state: {
        books: {
            hydraMember: [],
            totalItems: 0,
        },
        book: {
            id: null,
            name: null,
            description: null,
            text: null,
            category: null
        }
    },
    getters: {
        getBooks(state) {
            return state.books.hydraMember
        },
        getBook(state) {
            return state.book
        }
    }
}