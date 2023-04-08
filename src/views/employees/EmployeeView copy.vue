<script lang="ts" setup>
import { useEmployeeStore } from "@/stores/employee";
import { onMounted } from "vue";
import EmployeeDialog from "./EmployeeDialog.vue";
const employeeStore = useEmployeeStore();
const backendURL = import.meta.env.VITE_BACKEND_URL;
onMounted(async () => {
  console.log();
  await employeeStore.getEmployee();
});
</script>

<template>
  <EmployeeDialog></EmployeeDialog>
  <v-img
    class="bg-white"
    src="https://cdn.discordapp.com/attachments/1009486872185151530/1084429495542485073/Untitled79_20230312175530.png"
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

    <v-row
      width="100%"
      style="padding-top: 10px; padding-left: 40px; padding-right: 27px"
    >
      <v-card height="700px" width="100%">
        <v-row>
          <v-card width="100%">
            <v-table
              fixed-header
              style="border-radius: 15px"
              height="680px"
              class="overflow-y-auto"
            >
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
                      @click="employeeStore.deleteEmployee(item.id!)"
                    ></v-btn>
                  </td>
                </tr>
              </tbody>
            </v-table>
          </v-card>
        </v-row>
      </v-card>
    </v-row>
  </v-img>
  <ConfirmDialog ref="confirmDlg"></ConfirmDialog>
</template>

<script scoped></script>
