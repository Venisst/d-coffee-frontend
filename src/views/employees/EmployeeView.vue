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
  <v-btn @click="employeeStore.dialog = true" color="green">Add New</v-btn>
  <v-table>
    <thead>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Age</th>
        <th>tel.</th>
        <th>gender</th>
        <th>Operations</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="item of employeeStore.employees" :key="item.id">
        <td>{{ item.id }}</td>
        <td>{{ item.name }}</td>
        <td>{{ item.age }}</td>
        <td>{{ item.tel }}</td>
        <td>{{ item.gender }}</td>
        <td>
          <v-btn
            class="mr-5"
            @click="employeeStore.editEmployee(item)"
            color="secondary"
            >Edit</v-btn
          ><v-btn @click="employeeStore.deleteEmployee(item.id!)" color="error"
            >Delete</v-btn
          >
        </td>
      </tr>
    </tbody>
  </v-table>
</template>
