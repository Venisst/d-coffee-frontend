<script lang="ts" setup>
import { useCheckInOut } from "@/stores/checkInOut";
import { useUserStore } from "@/stores/user";
import { onMounted, ref } from "vue";

const CioStore = useCheckInOut();
const userId = localStorage.getItem("id");
const isCheckedIn = ref(false);

onMounted(async () => {
  await CioStore.getCio();
  // await CioStore.check()
  // set isCheckedIn to true if the user has already checked in today
  isCheckedIn.value = CioStore.cio.some(
    (item) =>
      item.date === new Date().toLocaleDateString() && item.time_out === null
  );
});

const checkInOut = async () => {
  if (isCheckedIn.value) {
    // perform check-out
    await CioStore.saveCio(parseInt(userId!));
    isCheckedIn.value = false;
  } else {
    // perform check-in
    await CioStore.saveCio(parseInt(userId!));
    isCheckedIn.value = true;
  }
};
</script>

<template>
  <br />
  <v-btn @click="checkInOut">{{ isCheckedIn ? "Checkout" : "Checkin" }}</v-btn>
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
    </tbody>
  </v-table>
</template>
