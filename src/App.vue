<template>
    <div class="container-fluid">
        <HeaderRow/>
        <div class="row mt-4">
            <CategoriesCol/>
            <div class="col-12 col-md-8 col-xl-9">
                <router-view/>
            </div>
        </div>
        <FooterRow foo="Astracode online library project"/>
    </div>
</template>

<script>

import HeaderRow from "@/components/HeaderRow.vue";
import CategoriesCol from "@/components/CategoriesCol.vue";
import FooterRow from "@/components/FooterRow.vue";

export default {
    name: 'App',
    components: {FooterRow, CategoriesCol, HeaderRow}
}
</script>

<style>

</style>
