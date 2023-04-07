<script setup lang="ts">
import { useBillStore } from "@/stores/bill";
import BillNav from "./BillNav.vue";

const billStore = useBillStore();
</script>

<template>
  <v-row justify="center">
    <v-dialog
      v-model="billStore.dialog"
      fullscreen
      :scrim="false"
      transition="dialog-bottom-transition"
    >
      <v-card>
        <v-toolbar dark color="primary">
          <v-btn icon dark @click="billStore.dialog = false">
            <v-icon>mdi-close</v-icon>
          </v-btn>
          <v-toolbar-title>Settings</v-toolbar-title>
          <v-spacer></v-spacer>
          <v-toolbar-items>
            <v-btn variant="text" @click="billStore.saveBill"> Save </v-btn>
          </v-toolbar-items>
        </v-toolbar>
        <v-btn width="10vh" @click="billStore.navDraw = true">text</v-btn>
        <v-container>
          <v-table>
            <thead>
              <tr>
                <th class="text-left">Name</th>
                <th class="text-left">Amount</th>
                <th class="text-left">Price</th>
                <th class="text-left">Total</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in billStore.BillDetail" :key="item.materialId">
                <td>{{ item.name }}</td>
                <td>{{ item.amount }}</td>
                <td>{{ item.price }}</td>
                <td>{{ item.total }}</td>
              </tr>
            </tbody>
          </v-table></v-container
        ></v-card
      >

      <BillNav></BillNav>
    </v-dialog>
  </v-row>
</template>
