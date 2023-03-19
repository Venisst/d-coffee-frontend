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
    rounded="lg"
    class="mb-3"
    height="40px"
    width="225px"
=======
    @click="customerStore.dialog = true"
    color="#9CC89E"
    height="40px"
    width="233px"
>>>>>>> f1fc2615bd3ef042eb14b3cb874af2bde4d54059
    >REGISTER</v-btn
  >
</template>
