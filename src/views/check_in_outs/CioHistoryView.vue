<script lang="ts" setup>
import { useCheckInOut } from "@/stores/checkInOut";
import { useUserStore } from "@/stores/user";
import { onMounted, ref } from "vue";

const CioStore = useCheckInOut();
const email = localStorage.getItem("email");
const isCheckedIn = ref(false);

onMounted(async () => {
  await CioStore.getCio();

  await CioStore.check(email!);
  // await CioStore.check()
  // set isCheckedIn to true if the user has already checked in today
  isCheckedIn.value = CioStore.cio.some(
    (item) => item.date === new Date().toLocaleDateString()
  );
});
</script>

<template>
  <v-table>
    <thead>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Date</th>
        <th>Time-In</th>
        <th>Time-Out</th>
        <th>Total-Hour</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="item of CioStore.cio" :key="item.id">
        <td>{{ item.employee?.id }}</td>
        <td>{{ item.employee?.name }}</td>
        <td>{{ item.date }}</td>
        <td>{{ item.time_in }}</td>
        <td>{{ item.time_out }}</td>
        <td>{{ item.total_hour?.toFixed(2) }}</td>
      </tr>
    </tbody>
  </v-table>
</template>
