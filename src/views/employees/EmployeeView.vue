<script lang="ts" setup>
import { useEmployeeStore } from "@/stores/employee";
import { onMounted } from "vue";
import EmployeeNav from "./EmployeeNav.vue";
import EmployeeDialog from "./EmployeeDialog.vue";

const employeeStore = useEmployeeStore();

onMounted(async () => {
  await employeeStore.getEmployee();
});
</script>

<template>
  <EmployeeNav />
  <v-container>
    <v-row>
      <v-spacer></v-spacer>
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
        <v-btn
          icon="mdi-account-multiple-plus"
          variant="text"
          color="green"
          @click="employeeStore.navDraw = true"
        ></v-btn>
      </v-col>
    </v-row>
  </v-container>

  <v-container>
    <v-table>
      <thead>
        <tr>
          <th>ID</th>
          <th>img</th>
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
              :src="`http://localhost:3000/employee/image${item.image}`"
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
              icon="mdi-account-edit"
              variant="text"
              size="normal"
              color="green"
              @click="employeeStore.editEmployee(item)"
            ></v-btn>
            <v-btn
              icon="mdi-delete-forever"
              variant="text"
              size="normal"
              color="error"
              @click="employeeStore.deleteEmployee(item.id!)"
            ></v-btn>
          </td>
        </tr>
      </tbody>
    </v-table>
  </v-container>
</template>
