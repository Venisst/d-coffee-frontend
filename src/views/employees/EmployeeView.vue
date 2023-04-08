<script lang="ts" setup>
import { useEmployeeStore } from "@/stores/employee";
<<<<<<< HEAD
import { onMounted,ref } from "vue";
=======
import { onMounted, ref } from "vue";
import ConfirmDialog from "../ConfirmDialog.vue";
>>>>>>> 1f6c579c725651a3c4d2f5965eae715ef7f6c245
import EmployeeDialog from "./EmployeeDialog.vue";
import { useReportStore } from "@/stores/report";
const employeeStore = useEmployeeStore();
<<<<<<< HEAD
const reportStore = useReportStore();
=======
const confirmDlg = ref();
>>>>>>> 1f6c579c725651a3c4d2f5965eae715ef7f6c245
const backendURL = import.meta.env.VITE_BACKEND_URL;
onMounted(async () => {
  console.log();
  await employeeStore.getEmployee();
});

const deleteEmployee = async (id: number) => {
  try {
    await confirmDlg.value.openDialog(
      "Please Confirm",
      `คุณต้องการลบ ${id} หรือไม่`
    );
    await employeeStore.deleteEmployee(id);
  } catch (e) {
    /* empty */
  }
};
</script>

<template>
  <!-- <v-switch label="Switch" @click="reportStore.getEmployee_info"></v-switch>
  <v-switch label="Switch" @click="employeeStore.getEmployee"></v-switch> -->
  <EmployeeDialog> </EmployeeDialog>
  <v-img
    class="bg-white"
    height="815"
    src="https://cdn.discordapp.com/attachments/1009486872185151530/1084429495542485073/Untitled79_20230312175530.png"
    cover
  >
    <v-container>
      <v-row>
        <v-col cols="7"></v-col>
        <v-col class="ml-15">
          <v-text-field
            density="compact"
            variant="solo"
            label="Search"
            append-inner-icon="mdi-magnify"
            single-line
            hide-details
            style="width: 300px"
          ></v-text-field>
        </v-col>
        <v-col class=""
          ><v-btn @click="employeeStore.dialog = true" color="green-lighten-1"
            ><v-icon icon="mdi-account-multiple-plus" size="25"></v-icon></v-btn
        ></v-col>
      </v-row>
    </v-container>

    <v-container>
      <v-table fixed-header height="670px" class="rounded-lg">
        <thead>
          <tr>
            <th>ID</th>
            <th>Image</th>
            <th>Name</th>
            <th>Address</th>
            <th>Tel.</th>
            <th>Email</th>
            <th>Position</th>
            <th>Hourly wage</th>
            <th>Operations</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item of employeeStore.employees" :key="item.id">
            <td>{{ item.id }}</td>
            <td>
              <v-img
                :src="`http://localhost:3000/employee/image/${item.image}`"
              ></v-img>
            </td>
            <td>{{ item.name }}</td>
            <td>{{ item.address }}</td>
            <td>{{ item.tel }}</td>
            <td>{{ item.email }}</td>
            <td>{{ item.position }}</td>
            <td>{{ item.wage }}</td>
            <td>
              <v-btn
                class="ma-2"
                variant="text"
                icon="mdi-pencil-outline"
                color="green"
                @click="employeeStore.editEmployee(item)"
              ></v-btn>
              <v-btn
                class="ma-2"
                variant="text"
                icon="mdi-delete-circle"
                color="red"
                @click="deleteEmployee(item.id!)"
              ></v-btn>
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-container>
  </v-img>
  <ConfirmDialog ref="confirmDlg"></ConfirmDialog>
</template>

<script scoped></script>
