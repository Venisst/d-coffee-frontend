<script lang="ts" setup>
import { useMaterialStore } from "@/stores/materia";
import { onMounted } from "vue";

const materialStore = useMaterialStore();

onMounted(async () => {
  await materialStore.getMaterials();
});
</script>
<template>
  <v-container>
    <v-row no-gutters class="ml-15">
      <v-col cols="2" class="ma-2 pa-2 ml-16">
        <div style="width: 250px">
          <v-select
            density="compact"
            label="Status"
            :items="['สินค้าทั้งหมด', 'สินค้าที่ใกล้หมด', 'สินค้าที่หมดแล้ว']"
            variant="solo"
          ></v-select>
        </div>
      </v-col>

      <v-col class="ma-2 ml-lg-16 pa-2">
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
      </v-col>

      <v-col class="ma-2 pa-2">
        <div>
          <v-btn color="green"
            ><v-icon icon="mdi-package-variant-plus" size="35"></v-icon
          ></v-btn>
        </div>
      </v-col>
    </v-row>
  </v-container>

  <v-card-text> </v-card-text>

  <!-- Show List Stock -->
  <v-container>
    <v-table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Quantity</th>
          <th>Unit</th>
          <th>Price Per Unit</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item of materialStore.materials" :key="item.mat_id">
          <td>{{ item.mat_id }}</td>
          <td>{{ item.mat_name }}</td>
          <td>{{ item.mat_quantity }}</td>
          <td>{{ item.mat_unit }}</td>
          <td>{{ item.mat_price_per_unit }}</td>
          <td>{{ item.mat_min_quantity }}</td>
          <td></td>
        </tr>
      </tbody>
    </v-table>
  </v-container>
</template>
