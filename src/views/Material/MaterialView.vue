<script lang="ts" setup>
import { useMaterialStore } from "@/stores/materia";
import { onMounted } from "vue";
import MaterialNav from "./MaterialNav.vue";

const materialStore = useMaterialStore();

onMounted(async () => {
  await materialStore.getMaterials();
});
</script>
<template>
  <MaterialNav />
  <v-container fluid>
    <v-row>
      <v-col cols="4">
        <v-hover v-slot="{ isHovering, props }" close-delay="200">
          <v-card
            :elevation="isHovering ? 6 : 2"
            :class="{ 'on-hover': isHovering }"
            class="mx-auto"
            v-bind="props"
            color="green-lighten-4"
            width="250px"
            height="90px"
          >
            <v-card-item title="จำนวนสินค้าที่พร้อมขาย">
              <template v-slot:subtitle>
                <v-icon
                  icon="mdi-coffee-maker-check"
                  size="30"
                  color="green-darken-2"
                  class="me-1 pb-1"
                ></v-icon>

                999
              </template>
            </v-card-item></v-card
          >
        </v-hover>
      </v-col>

      <v-col cols="4">
        <v-hover v-slot="{ isHovering, props }" close-delay="200">
          <v-card
            :elevation="isHovering ? 6 : 2"
            :class="{ 'on-hover': isHovering }"
            class="mx-auto"
            v-bind="props"
            width="250px"
            height="90px"
            color="amber-lighten-4"
          >
            <v-card-item title="จำนวนสินค้าที่ใกล้หมด">
              <template v-slot:subtitle>
                <v-icon
                  icon="mdi-alert"
                  size="30"
                  color="yellow-darken-2"
                  class="me-1 pb-1"
                ></v-icon>

                999
              </template>
            </v-card-item></v-card
          >
        </v-hover></v-col
      >

      <v-col cols="4">
        <v-hover v-slot="{ isHovering, props }" close-delay="200"
          ><v-card
            :elevation="isHovering ? 6 : 2"
            :class="{ 'on-hover': isHovering }"
            class="mx-auto"
            v-bind="props"
            width="250px"
            height="90px"
            color="red-lighten-4"
          >
            <v-card-item title="จำนวนสินค้าที่หมดแล้ว">
              <template v-slot:subtitle>
                <v-icon
                  icon="mdi-coffee-off"
                  size="30"
                  color="red-darken-4"
                  class="me-1 pb-1"
                ></v-icon>

                999
              </template>
            </v-card-item></v-card
          >
        </v-hover>
      </v-col>
    </v-row>
  </v-container>

  <v-container>
    <v-row no-gutters class="ml-15">
      <!-- <v-col cols="2" class="ma-2 pa-2 ml-16">
        <div style="width: 250px">
          <v-select
            density="compact"
            label="Status"
            :items="['สินค้าทั้งหมด', 'สินค้าที่ใกล้หมด', 'สินค้าที่หมดแล้ว']"
            variant="solo"
          ></v-select>
        </div>
      </v-col> -->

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
          <v-btn @click="materialStore.navDraw = true" color="green"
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
          <th>Operational</th>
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
          <td>
            <v-btn
              class="ma-2"
              variant="text"
              icon="mdi-pencil-circle"
              color="green-lighten-1"
              @click="materialStore.fixMaterial(item)"
            ></v-btn>
            <v-btn
              class="ma-2"
              variant="text"
              icon="mdi-delete-circle"
              color="red-lighten-2"
              @click="materialStore.deleteMaterial(item.mat_id!)"
            ></v-btn>
          </td>
        </tr>
      </tbody>
    </v-table>
  </v-container>
</template>
