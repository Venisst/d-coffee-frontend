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
    @click="customerStore.dialog = true"
    color="#9CC89E"
<<<<<<< HEAD
    height="40px"
    width="233px"
=======
    rounded="lg"
    class="mb-3"
    height="40px"
    width="225px"
>>>>>>> daa223a61fffeb7837a63553187edf3fc54335c2
    >REGISTER</v-btn
  >
</template>
