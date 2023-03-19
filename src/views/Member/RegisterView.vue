<script lang="ts" setup>
import { useCustomerStore } from "@/stores/customer";
import { onMounted } from "vue";
import RegisterDialog from "./RegisterDialog.vue";
const custoemrStore = useCustomerStore();

onMounted(async () => {
  await custoemrStore.getCustomers();
});
</script>
<template>
  <RegisterDialog></RegisterDialog>
  <v-btn
    @click="custoemrStore.dialog = true"
    color="#9CC89E"
    rounded="lg"
    class="mb-3"
    height="40px"
    width="225px"
    >REGISTER</v-btn
  >
</template>
