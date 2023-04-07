<script setup lang="ts">
import { useCheckMaterialStore } from "@/stores/checkMaterislDetail";
import CheckMatNav from "./CheckMatNav.vue";

const checkMatStore = useCheckMaterialStore();
</script>

<template>
  <v-row justify="center">
    <v-dialog
      v-model="checkMatStore.dialog"
      fullscreen
      :scrim="false"
      transition="dialog-bottom-transition"
    >
      <v-card>
        <v-toolbar dark color="brown-darken-2">
          <v-btn icon dark @click="checkMatStore.dialog = false">
            <v-icon>mdi-close</v-icon>
          </v-btn>

          <v-toolbar-title>Check Material</v-toolbar-title>
          <v-spacer></v-spacer>
          <v-toolbar-items>
            <v-btn
              elevation="2"
              variant="flat"
              color="green"
              class="mx-0 pl-10 pr-10"
            >
              Save
            </v-btn>
            <v-btn
              elevation="2"
              variant="flat"
              color="light-blue-darken-2"
              class="pl-10 pr-10"
              @click="checkMatStore.navDrawCheckMat = true"
              >Add</v-btn
            >
          </v-toolbar-items>
        </v-toolbar>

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
              <!-- <tr v-for="item in billStore.BillDetail" :key="item.materialId">
              <td>{{ item.name }}</td>
              <td>{{ item.amount }}</td>
              <td>{{ item.price }}</td>
              <td>{{ item.total }}</td>
            </tr> -->
            </tbody>
          </v-table></v-container
        >
      </v-card>
      <CheckMatNav />
    </v-dialog>
  </v-row>
</template>
