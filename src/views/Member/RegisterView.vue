<script lang="ts" setup>
import { useCustomerStore } from "@/stores/customer";
import { onMounted } from "vue";
import RegisterDialog from "./RegisterDialog.vue";
const customerStore = useCustomerStore();

onMounted(async () => {
  await customerStore.getCustomers();
});
</script>
<template>
  <RegisterDialog></RegisterDialog>
  <v-btn
<<<<<<< HEAD
    @click="custoemrStore.dialog = true"
    color="#9CC89E"
    height="40px"
    width="233px"
=======
    @click="customerStore.dialog = true"
    color="#9CC89E"
    rounded="lg"
    class="mb-3"
    height="40px"
    width="225px"
>>>>>>> e3a23d992733d088d072ed5e08f2aea30ca39ee6
    >REGISTER</v-btn
  >
</template>
