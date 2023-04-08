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
  <!-- <v-switch label="Switch" @click="customerStore.getCustomers_info"></v-switch>
  <v-switch label="Switch" @click="customerStore.getCustomers"></v-switch> -->
  <CustomerDialog></CustomerDialog>
  <v-img
    class="bg-white"
    height="851"
    src="https://cdn.discordapp.com/attachments/1009486872185151530/1084429495542485073/Untitled79_20230312175530.png"
    cover
  >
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

        <!-- <v-col>
          <v-btn @click="customerStore.dialog = true" color="green"
            ><v-icon icon="mdi-account-multiple-plus" size="25"></v-icon
          ></v-btn>
        </v-col> -->
      </v-row>
    </v-container>

    <v-container class="rounded-lg">
      <v-table fixed-header height="620px">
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
                class="ma-2"
                variant="text"
                icon="mdi-pencil-outline"
                color="green"
                @click="customerStore.editCustomer(item)"
              ></v-btn>
              <v-btn
                class="ma-2"
                variant="text"
                icon="mdi-delete-circle"
                color="red"
                @click="deleteCustomer(item.id!)"
              ></v-btn>
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-container>
  </v-img>
  <ConfirmDialog ref="confirmDlg"></ConfirmDialog>
</template>
