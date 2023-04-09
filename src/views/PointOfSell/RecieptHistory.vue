<script lang="ts" setup>
import { onMounted, ref } from "vue";
import { useReportStore } from "@/stores/report";
import { useOrderStore } from "@/stores/order";
const orderStore = useOrderStore();
const reportStore = useReportStore();
const backendURL = import.meta.env.VITE_BACKEND_URL;
onMounted(async () => {
  console.log();
  await orderStore.getOrder();
});
</script>

<template>
  <!-- <v-switch label="Switch" @click="reportStore.getEmployee_info"></v-switch>
  <v-switch label="Switch" @click="employeeStore.getEmployee"></v-switch> -->

  <v-layout class="bg-color">
    <v-row>
      <v-container fluid>
        <!-- ครอบทั้งหมด -->
        <!-- แถบด้านบน -->
        <v-row class="justify-center align-center">
          <v-card color="#3C2317" width="100%" height="88px">
            <div class="ma-6">
              <v-conteiner>
                <v-row>
                  <v-col cols="6"></v-col>
                  <v-col>
                    <v-text-field
                      density="compact"
                      variant="solo"
                      label="Search"
                      append-inner-icon="mdi-magnify"
                      single-line
                      hide-details
                      style="width: 400px"
                      @click="orderStore.searchHis($event)"
                    ></v-text-field>
                  </v-col>
                </v-row>
              </v-conteiner>
            </div>
          </v-card>
        </v-row>

        <!-- ตาราง -->
        <br />
        <v-container>
          <v-row>
            <v-card
              color="#3C2317"
              width="100%"
              height="80vh"
              style="padding: 12px"
            >
              <v-table fixed-header height="77vh">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Amount</th>
                    <th>Total</th>
                    <th>Recieve</th>
                    <th>Change</th>
                    <th>Payment</th>
                    <th>Date</th>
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
                  </tr>
                </tbody>
              </v-table>
            </v-card>
          </v-row>
        </v-container>

        <!-- ครอบทั้งหมด -->
      </v-container>
    </v-row>
  </v-layout>
</template>

<style scoped>
.bg-color {
  background-color: #eae3c8;
  min-height: 93vh;
}
</style>
