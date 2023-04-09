<!-- Check mat -->
<script lang="ts" setup>
import { useCheckMaterialStore } from "@/stores/checkMaterislDetail";
import ConfirmDialog from "../ConfirmDialog.vue";
import CheckMatNav from "./CheckMatNav.vue";
import { onMounted, ref } from "vue";
import CheckMatDetailShow from "./CheckMatDetailShow.vue";
const checkMatStore = useCheckMaterialStore();
const confirmDlg = ref();
onMounted(async () => {
  await checkMatStore.getCheckMaterials();
});

const deleteCheckMaterial = async (mat_id: number) => {
  try {
    await confirmDlg.value.openDialog(`คุณต้องการลบ ID ที่ ${mat_id} หรือไม่`);
    await checkMatStore.deleteCheckMat(mat_id);
  } catch (e) {
    /*empty*/
  }
};
</script>

<template>
  <CheckMatNav />
  <CheckMatDetailShow />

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
              @click="deleteCheckMaterial(item.check_mat_id!)"
            ></v-btn>

            <!-- click add mat detail to show dailog  -->
            <v-btn
              class="ma-2"
              variant="text"
              icon="mdi-eye-off-outline"
            ></v-btn>
          </td>
        </tr>
      </tbody>
    </v-table>
  </v-container>
  <ConfirmDialog ref="confirmDlg"></ConfirmDialog>
</template>
