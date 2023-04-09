<script lang="ts" setup>
import { useBillStore } from "@/stores/bill";
import { onMounted, ref } from "vue";
import ConfirmDialog from "../ConfirmDialog.vue";
import BillDialog from "./BillDialog.vue";
const billStore = useBillStore();

const confirmDlg = ref();

onMounted(async () => {
  await billStore.getBills();
});

const deleteBill = async (id: number) => {
  try {
    await confirmDlg.value.openDialog(
      "Please Confirm",
      `คุณต้องการลบ ID ที่ ${id} หรือไม่`
    );
    await billStore.deleteBill(id);
  } catch (e) {
    console.log(e);
  }
};
</script>

<template>
  <BillDialog></BillDialog>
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
        <v-btn class="ma-5" @click="billStore.dialog = true" color="green"
          ><v-icon icon="mdi-package-variant-plus" size="35"></v-icon>
        </v-btn>
      </v-col>
    </v-row>
  </v-container>

  <v-container class="rounded-lg">
    <v-table width="200" fixed-header height="620px">
      <thead>
        <tr>
          <th>ID</th>
          <th>Shop Name</th>
          <th>Date</th>
          <th>Time</th>
          <th>Total</th>
          <th>Buy</th>
          <th>Change</th>
          <th>Operations</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item of billStore.Bill" :key="item.id">
          <td>{{ item.id }}</td>
          <td>{{ item.shop_name }}</td>
          <td>{{ item.date }}</td>
          <td>{{ item.time }}</td>
          <td>{{ item.total }}</td>
          <td>{{ item.buy }}</td>
          <td>{{ item.change }}</td>
          <td>
            <v-btn
              class="ma-2"
              variant="text"
              icon="mdi-delete-circle"
              color="red-lighten-2"
              @click="deleteBill(item.id!)"
            ></v-btn>
          </td>
        </tr>
      </tbody>
    </v-table>
  </v-container>
  <ConfirmDialog ref="confirmDlg"></ConfirmDialog>
</template>

<style scoped>
.green-bg {
  background-color: #d8f3dc;
}

.blue-bg {
  background-color: #cfe1f2;
}
</style>
