<script lang="ts" setup>
import { useUserStore } from "@/stores/user";
import { onMounted } from "vue";

const userStore = useUserStore();

onMounted(async () => {
  await userStore.getUsers();
});
</script>
<template>
  <br />
  <v-btn @click="userStore.dialog = true">Checkin</v-btn>
  <br />
  <v-table>
    <thead>
      <tr>
        <th>ID</th>
        <th>Date</th>
        <th>Time-In</th>
        <th>Time-Out</th>
      </tr>
    </thead>

    <tbody></tbody>
  </v-table>
</template>
