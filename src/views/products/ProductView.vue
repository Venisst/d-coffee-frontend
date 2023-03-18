<script lang="ts" setup>
import { useProductStore } from "@/stores/product";
import { onMounted } from "vue";
import ProductDialog from "./ProductDialog.vue";

const productStore = useProductStore();

onMounted(async () => {
  await productStore.getProducts();
});
</script>
<template>
  <ProductDialog></ProductDialog>
  <v-container>
    <v-row class="justify-center align-center">
      <v-col class="ma-2 ml-16 mt-5">
        <div style="width: 250px">
          <v-select
            density="compact"
            label="Category"
            :items="['Drinks', 'Foods', 'Bakerys']"
            variant="solo"
          ></v-select>
        </div>
      </v-col>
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
        <div>
          <v-btn @click="productStore.dialog = true" color="green"
            >Add New</v-btn
          >
        </div>
      </v-col>
    </v-row>
  </v-container>

  <v-card-text> </v-card-text>

  <v-container>
    <v-table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Image</th>
          <th>Name</th>
          <th>Price</th>
          <th>Operations</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item of productStore.products" :key="item.id">
          <td>{{ item.id }}</td>
          <td>
            <v-img  
              :src="`http://localhost:3000/products/image/${item.image}`" 
            ></v-img>
            <!-- เรียกตัวservice -->
          </td>
          <td>{{ item.name }}</td>
          <td>{{ item.price }}</td>
          <td>
            <v-btn
              color="green-darken-1"
              class="mr-5"
              @click="productStore.editProduct(item)"
              >Edit</v-btn
            ><v-btn
              @click="productStore.deleteProduct(item.id!)"
              color="red-darken-2"
              >Delete</v-btn
            >
          </td>
        </tr>
      </tbody>
    </v-table>
  </v-container>
</template>
