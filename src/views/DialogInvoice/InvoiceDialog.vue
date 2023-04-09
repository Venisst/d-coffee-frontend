<script setup lang="ts">
import { useOrderStore } from "@/stores/order";
const OrderStore = useOrderStore();
</script>

<template>
  <v-dialog v-model="OrderStore.dialogInvoice" persistent width="1024">
    <v-card>
      <div v-if="OrderStore.orderBill" class="content-wrap aligncenter">
        <tr>
          <td class="content-wrap aligncenter">
            <h2>D-Coffee</h2>
          </td>
        </tr>
        <p>หมายเลขใบเสร็จ: {{ OrderStore.orderBill.id }}</p>
        <p>วันที่สร้าง: {{ OrderStore.orderBill.createdDate }}</p>
        <p>เวลา: {{ OrderStore.orderBill.time }}</p>
        <p>รวมทั้งสิ้น: {{ OrderStore.orderBill.total }}</p>
        <p>จำนวนเงินที่ได้รับ: {{ OrderStore.orderBill.recevied }}</p>
        <p>เงินทอน: {{ OrderStore.orderBill.changed }}</p>
        <table>
          <thead>
            <tr>
              <th>ชื่อสินค้า</th>
              <th>ราคา</th>
              <th>จำนวน</th>
              <th>รวม</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, index) in OrderStore.orderDetail" :key="index">
              <td>{{ item.name }}</td>
              <td>{{ item.price }}</td>
              <td>{{ item.amount }}</td>
              <td>{{ item.price * item.amount }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <v-btn @click="OrderStore.dialogInvoice = false">Close</v-btn>
    </v-card>
  </v-dialog>
</template>
