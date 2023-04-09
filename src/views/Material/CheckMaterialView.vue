<!-- Check mat -->
<script lang="ts" setup>
import { useCheckMaterialStore } from "@/stores/checkMaterislDetail";
import ConfirmDialog from "../ConfirmDialog.vue";
import { onMounted, ref } from "vue";
import CheckMatDetailShow from "./CheckMatDetailShow.vue";
import CheckMaterialDialog from "./CheckMaterialDialog.vue";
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
  <v-layout class="bg-color">
    <v-row>
      <v-container>
        <CheckMatNav />
        <CheckMatDetailShow />

        <!-- Show List Stock -->
        <v-container>
          <v-row>
            <v-card
              color="brown-darken-2"
              width="100%"
              height="88vh"
              style="padding: 12px"
            >
              <v-table fixed-header height="85vh" class="rounded-lg">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Employee.</th>
                    <th>Operations</th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    v-for="item of checkMatStore.checkMat"
                    :key="item.check_mat_id"
                  >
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

                      <v-btn
                        class="ma-2"
                        variant="text"
                        icon="mdi-eye-outline"
                        @click="
                          checkMatStore.getcheckMaterialById(item.check_mat_id!)
                        "
                      ></v-btn>
                    </td>
                  </tr>
                </tbody>
              </v-table>
            </v-card>
          </v-row>
        </v-container>
      </v-container>
    </v-row>
  </v-layout>
  <ConfirmDialog ref="confirmDlg"></ConfirmDialog>
</template>

<style scoped>
.bg-color {
  background-color: #eae3c8;
  min-height: 93vh;
}
.green-bg {
  background-color: #d8f3dc;
}

.blue-bg {
  background-color: #cfe1f2;
}
</style>
