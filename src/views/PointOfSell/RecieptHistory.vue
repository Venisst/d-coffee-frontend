<script lang="ts" setup>
import { onMounted, ref } from "vue";
import { useReportStore } from "@/stores/report";
import { useOrderStore } from "@/stores/order";
import InvoiceDialog from "@/views/DialogInvoice/InvoiceDialog.vue";
const orderStore = useOrderStore();
const reportStore = useReportStore();
const backendURL = import.meta.env.VITE_BACKEND_URL;
onMounted(async () => {
  console.log();
  await orderStore.getOrder();
});
</script>

<template>
  <InvoiceDialog></InvoiceDialog>

  <v-container>
    <v-table fixed-header height="670px" class="rounded-lg">
      <thead>
        <tr>
          <th>Order ID</th>
          <th>Amount</th>
          <th>Total</th>
          <th>Recieve</th>
          <th>Change</th>
          <th>Payment</th>
          <th>Date</th>
          <th>Operations</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item of orderStore.order" :key="item.id">
          <td>{{ item.id }}</td>
          <td>{{ item.amount }}</td>
          <td>{{ item.total }}</td>
          <td>{{ item.recevied }}</td>
          <td>{{ item.change }}</td>
          <td>{{ item.payment }}</td>
          <td>{{ item.createdDate }}</td>
          <td>
            <v-btn
              color="success"
              size="35"
              icon="mdi mdi-eye"
              @click="orderStore.getOrderID(item.id!)"
            ></v-btn>
          </td>
        </tr>
      </tbody>
    </v-table>
  </v-container>
</template>
