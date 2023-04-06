<script lang="ts" setup>
import { useProductStore } from "@/stores/product";
import { onMounted, ref } from "vue";
import ProductDialog from "./ProductDialog.vue";
import ConfirmDialog from "../ConfirmDialog.vue";

const productStore = useProductStore();
const confirmDlg = ref();
const select = ref("All");

onMounted(async () => {
  await productStore.getProducts();
});

async function onCategoryChange(cat: String) {
  switch (cat) {
    case "All":
      await productStore.getProducts();
      break;
    case "Drinks":
      await productStore.getProductsByCategory(1);
      break;
    case "Food":
      await productStore.getProductsByCategory(2);
      break;
    case "Bakery":
      await productStore.getProductsByCategory(3);
      break;
  }
}

const deleteProduct = async (id: number) => {
  try {
    await confirmDlg.value.openDialog(
      "Please Confirm",
      `คุณต้องการลบ ${id} หรือไม่`
    );
    await productStore.deleteProduct(id);
  } catch (e) {
    /* empty */
  }
};
</script>

<template>
  <ProductDialog></ProductDialog>
  <v-img
    class="bg-white"
    height="820"
    src="https://cdn.discordapp.com/attachments/1009486872185151530/1084429495542485073/Untitled79_20230312175530.png"
    cover
  >
    <v-container>
      <v-row class="justify-center align-center">
        <v-col class="ma-2 ml-16 mt-5">
          <div style="width: 250px">
            <v-select
              density="compact"
              label="Category"
              :items="['All', 'Drinks', 'Food', 'Bakery']"
              variant="solo"
              @update:modelValue="onCategoryChange"
              v-model="select"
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

    <v-container>
      <v-table fixed-header height="590px" class="rounded-lg">
        <thead>
          <tr>
            <th>ID</th>
            <th>Image</th>
            <th>Name</th>
            <th>Price</th>
            <th>type</th>
            <th>size</th>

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
            <td>{{ item.type }}</td>
            <td>{{ item.size }}</td>

            <td>
              <v-btn
                color="green-darken-1"
                class="mr-5"
                @click="productStore.editProduct(item)"
                >Edit</v-btn
              ><v-btn @click="deleteProduct(item.id!)" color="red-darken-2"
                >Delete</v-btn
              >
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-container>
  </v-img>
  <ConfirmDialog ref="confirmDlg"></ConfirmDialog>
</template>
