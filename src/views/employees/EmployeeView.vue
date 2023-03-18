<script lang="ts" setup>
import { useEmployeeStore } from "@/stores/employee";
import { onMounted } from "vue";
import EmployeeDialog from "./EmployeeDialog.vue";

const employeeStore = useEmployeeStore();

onMounted(async () => {
  await employeeStore.getEmployee();
});
</script>
<template>
  <EmployeeDialog></EmployeeDialog>
  <v-container>
    <v-row class="justify-center align-center">
      <v-col></v-col>
      <v-col></v-col>
      <v-col>
        <div style="width: 450px">
          <v-text-field
            density="compact"
            variant="solo"
            label="Search"
            append-inner-icon="mdi-magnify"
            single-line
            hide-details
          ></v-text-field>
        </div>
      </v-col>

      <v-col>
        <div>
          <v-btn @click="employeeStore.dialog = true" color="green"
            >Add New</v-btn
          >
        </div>
      </v-col>
    </v-row>
  </v-container>

  <v-table>
    <thead>
      <tr>
        <th>No.</th>
        <th>ID</th>
        <th>Name</th>
        <th>Address</th>
        <th>Tel.</th>
        <th>Email</th>
        <th>Position</th>
        <th>Wage</th>
        <th>Operations</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="item of employeeStore.employees" :key="item.no">
        <td>{{ item.no }}</td>
        <td>{{ item.id }}</td>
        <td>{{ item.name }}</td>
        <td>{{ item.address }}</td>
        <td>{{ item.tel }}</td>
        <td>{{ item.email }}</td>
        <td>{{ item.position }}</td>
        <td>{{ item.wage }}</td>
        <td>
          <v-btn
            class="mr-5"
            @click="employeeStore.editEmployee(item)"
            color="secondary"
            >Edit</v-btn
          ><v-btn @click="employeeStore.deleteEmployee(item.no!)" color="error"
            >Delete</v-btn
          >
        </td>
      </tr>
    </tbody>
  </v-table>
</template>
