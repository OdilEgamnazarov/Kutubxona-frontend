<template>
    <!-- container begins -->
    <div class="container-fluid">

        <HeaderRow/>

        <!-- main row begins -->
        <div class="row mt-4">

            <CategoriesCol/>

            <!-- content begins -->
            <div class="col-12 col-md-10 mt-4 mt-md-0">
                <router-view/>
            </div>
            <!-- content ends -->
        </div>
        <!-- main row ends -->
        <FooterRow/>
    </div>
    <!-- container ends -->
</template>

<script>

import HeaderRow from "@/components/HeaderRow.vue";
import CategoriesCol from "@/components/CategoriesCol.vue";
import FooterRow from "@/components/FooterRow.vue";

export default {
  name: 'App',
  components: {
      FooterRow, CategoriesCol, HeaderRow
  }
}
</script>

<style>
</style>
