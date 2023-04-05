<script lang="ts" setup>
import { useCustomerStore } from "@/stores/customer";
import { onMounted, ref } from "vue";
import CustomerDialog from "./CustomerDialog.vue";
import ConfirmDialog from "../ConfirmDialog.vue";

const customerStore = useCustomerStore();
const confirmDlg = ref();
onMounted(async () => {
  await customerStore.getCustomers();
});

const deleteCustomer = async (id: number) => {
  try {
    await confirmDlg.value.openDialog(
      "Please Confirm",
      `คุณต้องการลบ ${id} หรือไม่`
    );
    await customerStore.deleteCustomer(id);
  } catch (e) {
    /* empty */
  }
};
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
          @click="customerStore.dialog = true"
        ></v-btn>
      </v-col>
    </v-row>
  </v-container>

  <v-container>
    <v-table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Tel</th>

          <th>Operations</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item of customerStore.customers" :key="item.id">
          <td>{{ item.id }}</td>
          <td>{{ item.name }}</td>
          <td>{{ item.tel }}</td>

          <td>
            <v-btn
              icon="mdi-account-edit"
              variant="text"
              size="normal"
              color="green"
              @click="customerStore.editCustomer(item)"
            ></v-btn>
            <v-btn
              icon="mdi-delete-forever"
              variant="text"
              size="normal"
              color="error"
              @click="deleteCustomer(item.id!)"
            ></v-btn>
          </td>
        </tr>
      </tbody>
    </v-table>
  </v-container>
  <ConfirmDialog ref="confirmDlg"></ConfirmDialog>
</template>
