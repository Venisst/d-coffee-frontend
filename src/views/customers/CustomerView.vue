<script lang="ts" setup>
import { useCustomerStore } from "@/stores/customer";
import { onMounted } from "vue";
import CustomerDialog from "./CustomerDialog.vue";
const custoemrStore = useCustomerStore();

onMounted(async () => {
  await custoemrStore.getCustomers();
});
</script>
<template>
  <CustomerDialog></CustomerDialog>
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
          @click="custoemrStore.dialog = true"
        ></v-btn>
      </v-col>
    </v-row>
  </v-container>

  <v-table>
    <thead>
      <tr>
        <th>ID Customer</th>
        <th>Name</th>
        <th>Tel</th>

        <th>Operations</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="item of custoemrStore.customers" :key="item.id">
        <td>{{ item.id }}</td>
        <td>{{ item.name }}</td>
        <td>{{ item.tel }}</td>

        <td>
          <v-btn
            icon="mdi-account-edit"
            variant="text"
            size="normal"
            color="green"
            @click="custoemrStore.editCustomer(item)"
          ></v-btn>
          <v-btn
            icon="mdi-delete-forever"
            variant="text"
            size="normal"
            color="error"
            @click="custoemrStore.deleteCustomer(item.id!)"
          ></v-btn>
        </td>
      </tr>
    </tbody>
  </v-table>
</template>
