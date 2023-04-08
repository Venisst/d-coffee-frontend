<script lang="ts" setup>
import { useCheckInOut } from "@/stores/checkInOut";
import { useUserStore } from "@/stores/user";
import { onMounted, ref } from "vue";

const CioStore = useCheckInOut();
const email = localStorage.getItem("email");
const isCheckedIn = ref(false);

onMounted(async () => {
  await CioStore.getCio();
  await CioStore.check();
  console.log(CioStore.getCio());
  // await CioStore.check()
  // set isCheckedIn to true if the user has already checked in today
  isCheckedIn.value = CioStore.cio.some(
    (item) =>
      item.date === new Date().toLocaleDateString() && item.time_out === null
  );
});

// const deleteMatDItem = async (id: number) => {
//   try {
//     await confirmDlg.value.openDialog(
//       "Please Confirm",
//       `คุณต้องการลบ ${id} หรือไม่`
//     );
//     await checkMatStore.deleteCheckMatDetail(id);
//   } catch (e) {
//     /* empty */
//   }
// };

const checkInOut = async () => {
  console.log(isCheckedIn.value);
  if (isCheckedIn.value) {
    // perform check-out
    await CioStore.saveCio(email!);
    isCheckedIn.value = false;
  } else {
    // perform check-in
    await CioStore.saveCio(email!);
    isCheckedIn.value = true;
  }

  await CioStore.check();
  isCheckedIn.value = CioStore.cio.some(
    (item) =>
      item.date === new Date().toLocaleDateString() && item.time_out === null
  );
  console.log(isCheckedIn.value);
};
</script>
<template>
  {{ CioStore.btn }}
  <br />
  <v-btn v-if="!CioStore.btn" @click="checkInOut">Checkin</v-btn>
  <v-btn v-if="!CioStore.btn" @click="checkInOut">Checkout</v-btn>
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
