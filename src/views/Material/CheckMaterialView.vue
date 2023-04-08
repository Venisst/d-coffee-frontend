<!-- Check mat -->
<script lang="ts" setup>
import { useCheckMaterialStore } from "@/stores/checkMaterislDetail";
import { useMaterialStore } from "@/stores/material.js";
import CheckMatNav from "./CheckMatNav.vue";
import { onMounted, ref } from "vue";
import type { VForm } from "vuetify/components";
const materialStore = useMaterialStore();
const checkMatStore = useCheckMaterialStore();
onMounted(async () => {
  await checkMatStore.getCheckMaterials();
});
</script>

<template>
  <CheckMatNav />

  <v-container>
    <v-table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Employee ID</th>
          <th>Name</th>
          <th>Check Material Quantity Last</th>
          <th>Check Material Quantity Remain</th>
          <th>Check Material Expire</th>
          <th>Date/Time</th>
        </tr>
      </thead>
      <tbody
        v-for="(item, index) of checkMatStore.checkMaterialDetail"
        :key="item.cmd_id"
      >
        <tr
          :class="[
            index % 2 === 0
              ? 'bg-white'
              : index % 1 === 0
              ? 'bg-brown-lighten-4'
              : '',
          ]"
        >
          <td>{{ item.cmd_id }}</td>
          <td>{{}}</td>
          <td>{{ item.cmd_name }}</td>
          <td>{{ item.cmd_qty_last }}</td>
          <td>{{ item.cmd_qty_remain }}</td>
          <td>{{ item.cmd_qty_expire }}</td>
          <!-- <td>{{ item.createdDate }}</td> -->
          <!-- <td>
              <v-btn
                class="ma-2"
                variant="text"
                icon="mdi-pencil-outline"
                color="green-lighten-1"
                @click="materialStore.fixMaterial(item)"
              ></v-btn>
              <v-btn
                class="ma-2"
                variant="text"
                icon="mdi-delete-circle"
                color="red-lighten-2"
                @click="deleteMaterial(item.mat_id!)"
              ></v-btn>
            </td> -->
        </tr>
      </tbody>
    </v-table>
  </v-container>
  <ConfirmDialog ref="confirmDlg"></ConfirmDialog>
</template>
