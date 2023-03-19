<script lang="ts" setup>
import { useStoreStore } from "@/stores/store";
import { onMounted } from "vue";
import StoreDialog from "./StoreDialog.vue";
const storeStore = useStoreStore();

onMounted(async () => {
  await storeStore.getStores();
});
</script>
<template>
  <StoreDialog></StoreDialog>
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
          icon="mdi-storefront-plus"
          variant="text"
          color="green"
          @click="storeStore.dialog = true"
        ></v-btn>
      </v-col>
    </v-row>
  </v-container>

  <v-table>
    <thead>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Address</th>
        <th>Tel.</th>

        <th>Operations</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="item of storeStore.stores" :key="item.id">
        <td>{{ item.id }}</td>
        <td>{{ item.name }}</td>
        <td>{{ item.address }}</td>
        <td>{{ item.tel }}</td>

        <td>
          <v-btn
            icon="mdi-storefront-edit"
            variant="text"
            size="normal"
            color="green"
            @click="storeStore.editStore(item)"
          ></v-btn>
          <v-btn
            icon="mdi-delete-forever"
            variant="text"
            size="normal"
            color="error"
            @click="storeStore.deleteStore(item.id!)"
          ></v-btn>
        </td>
      </tr>
    </tbody>
  </v-table>
</template>
