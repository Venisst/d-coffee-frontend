<!-- Check mat -->
<script lang="ts" setup>
import { useCheckMaterialStore } from "@/stores/checkMaterislDetail";

import CheckMatNav from "./CheckMatNav.vue";
import { onMounted, ref } from "vue";
const checkMatStore = useCheckMaterialStore();
onMounted(async () => {
  await checkMatStore.getCheckMaterials();
});
</script>

<template>
  <CheckMatNav />

  <v-container>
    <v-table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Date</th>
          <th>Time</th>
          <th>Employee</th>
          <th>Operations</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item of checkMatStore.checkMat" :key="item.check_mat_id">
          <td>{{ item.check_mat_id }}</td>
          <td>{{ item.check_mat_date }}</td>
          <td>{{ item.check_mat_time }}</td>
          <td>{{ item.employee?.name }}</td>
          <td>
            <v-btn
              class="ma-2"
              variant="text"
              icon="mdi-delete-circle"
              color="red-lighten-2"
              @click="checkMatStore.deleteCheckMat(item.check_mat_id!)"
            ></v-btn>
          </td>
        </tr>
      </tbody>
    </v-table>
  </v-container>
  <ConfirmDialog ref="confirmDlg"></ConfirmDialog>
</template>
