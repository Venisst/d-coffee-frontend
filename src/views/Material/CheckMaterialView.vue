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
      <CheckMatDetailShow />
      <CheckMaterialDialog />

      <v-container>
        <v-row>
          <v-col class="d-flex justify-center align-center ma-2 ml-lg-16 pa-2">
            <div style="width: 500px">
              <v-text-field
                density="compact"
                variant="solo"
                label="Search"
                append-inner-icon="mdi-magnify"
                single-line
                hide-details
              ></v-text-field>
            </div>
            <v-btn
              class="ma-5"
              @click="checkMatStore.dialog = true"
              color="green"
              ><v-icon icon="mdi-package-variant-plus" size="35"></v-icon>
            </v-btn>
          </v-col>
        </v-row>
      </v-container>
      <v-container>
        <v-container>
          <v-row class="justify-center align-center">
            <v-card color="brown-darken-2" width="100%" style="padding: 12px">
              <v-table fixed-header height="77vh">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Address</th>
                    <th>Tel.</th>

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
