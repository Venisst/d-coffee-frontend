<script lang="ts" setup>
import { useCheckInOut } from "@/stores/checkInOut";
import { useUserStore } from "@/stores/user";
import { onMounted } from "vue";

const CioStore = useCheckInOut();

onMounted(async () => {
  await CioStore.getCio();
});
<<<<<<< HEAD
const x = localStorage.getItem("id");
=======
const userId = localStorage.getItem("id");
>>>>>>> 552fed6a9ba5352d9f899776a85fc70be9ea37e1
</script>
<template>
  <br />
  <v-btn @click="CioStore.saveCio(parseInt(userId!))">Checkin</v-btn>
  <br />

  <v-table>
    <thead>
      <tr>
        <th>ID</th>
        <th>Date</th>
        <th>Time-In</th>
        <th>Time-Out</th>
        <th>Total-Hour</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="item of CioStore.cio" :key="item.id">
        <td>{{ item.id }}</td>
        <td>{{ item.date }}</td>
        <td>{{ item.time_in }}</td>
        <td>{{ item.time_out }}</td>
        <td>{{ item.total_hour }}</td>
      </tr>
    </tbody></v-table
  >
</template>
