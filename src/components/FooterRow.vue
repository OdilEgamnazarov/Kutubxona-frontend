<template>
    <div class="row">
        <div class="col">
            <footer class="bg-dark text-light p-5 mt-4 text-center">
                &copy; All rights reserved {{foo}} - {{bar}}
            </footer>
        </div>
    </div>
</template>

<script>
export default {
    props: {
        foo: {
            type: String,
            required: true
        },
        bar: {
            type: Number,
            default: 2024
        }
    }
}
</script>


<style scoped>

</style>