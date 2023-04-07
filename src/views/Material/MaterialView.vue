<script lang="ts" setup>
import { useMaterialStore } from "@/stores/material";
import { onMounted, ref } from "vue";
import MaterialNav from "./MaterialNav.vue";
import ConfirmDialog from "../ConfirmDialog.vue";
import { useCheckMaterialStore } from "@/stores/checkMaterislDetail";
import CheckMaterialDialog from "./CheckMaterialDialog.vue";
const materialStore = useMaterialStore();
const checkMatStore = useCheckMaterialStore();
const confirmDlg = ref();

onMounted(async () => {
  await materialStore.getMaterials();
});

const deleteMaterial = async (id: number) => {
  try {
    await confirmDlg.value.openDialog(
      "Please Confirm",
      `คุณต้องการลบ ${id} หรือไม่`
    );
    await materialStore.deleteMaterial(id);
  } catch (e) {
    /* empty */
  }
};
</script>

<template>
  <CheckMaterialDialog />
  <MaterialNav />

<<<<<<< HEAD
  <v-container fluid>
    <v-row>
      <v-col cols="4">
        <v-hover v-slot="{ isHovering, props }" close-delay="200">
          <v-card
            :elevation="isHovering ? 6 : 2"
            :class="{ 'on-hover': isHovering }"
            class="mx-auto"
            v-bind="props"
            width="250px"
            height="90px"
            color="green-lighten-5"
          >
            <v-card-item title="จำนวนสินค้าที่พร้อมขาย">
              <template v-slot:subtitle>
                <v-icon
                  icon="mdi-coffee-maker-check"
                  size="30"
                  color="green-darken-2"
                  class="me-1 pb-1"
                ></v-icon>
              </template> </v-card-item
          ></v-card>
        </v-hover>
      </v-col>
=======
  <v-img
    class="bg-white"
    src="https://cdn.discordapp.com/attachments/1009486872185151530/1084429495542485073/Untitled79_20230312175530.png"
    cover
  >
    <v-container fluid>
      <v-row>
        <v-col cols="4">
          <v-hover v-slot="{ isHovering, props }" close-delay="200">
            <v-card
              :elevation="isHovering ? 6 : 2"
              :class="{ 'on-hover': isHovering }"
              class="mx-auto"
              v-bind="props"
              width="250px"
              height="90px"
              color="green-lighten-5"
            >
              <v-card-item title="จำนวนสินค้าที่พร้อมขาย">
                <template v-slot:subtitle>
                  <v-icon
                    icon="mdi-coffee-maker-check"
                    size="30"
                    color="green-darken-2"
                    class="me-1 pb-1"
                  ></v-icon>
                </template> </v-card-item
            ></v-card>
          </v-hover>
        </v-col>
>>>>>>> c44cc7f30e8a49f32e002cec10eb211f791cefcc

      <v-col cols="4">
        <v-hover v-slot="{ isHovering, props }" close-delay="200">
          <v-card
            :elevation="isHovering ? 6 : 2"
            :class="{ 'on-hover': isHovering }"
            class="mx-auto"
            v-bind="props"
            width="250px"
            height="90px"
            color="amber-lighten-5"
          >
            <v-card-item title="จำนวนสินค้าที่ใกล้หมด">
              <template v-slot:subtitle>
                <v-icon
                  icon="mdi-alert"
                  size="30"
                  color="yellow-darken-2"
                  class="me-1 pb-1"
                ></v-icon>

<<<<<<< HEAD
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
            color="red-lighten-5"
          >
            <v-card-item title="จำนวนสินค้าที่หมดแล้ว">
              <template v-slot:subtitle>
                <v-icon
                  icon="mdi-coffee-off"
                  size="30"
                  color="red-darken-4"
                  class="me-1 pb-1"
                ></v-icon>
              </template> </v-card-item
          ></v-card>
        </v-hover>
      </v-col>
    </v-row>
  </v-container>

  <v-container>
    <v-row>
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

      <v-spacer></v-spacer>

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
        <v-btn
          class="ma-5"
          @click="materialStore.navDraw = true"
          color="brown-darken-2"
          ><v-icon icon="mdi-package-variant-plus" size="35"></v-icon>
        </v-btn>
        <v-btn @click="checkMatStore.dialog = true" color="brown-darken-2"
          ><v-icon icon="mdi-file-check-outline" size="35"></v-icon
        ></v-btn>
      </v-col>
    </v-row>
  </v-container>

  <!-- Show List Stock -->
  <v-container>
    <v-table fixed-header height="480px" class="rounded-lg">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Quantity</th>
          <th>Unit</th>
          <th>Price Per Unit</th>
          <th>Status</th>
          <th></th>
        </tr>
      </thead>
      <tbody
        v-for="(item, index) of materialStore.materials"
        :key="item.mat_id"
      >
        <tr
          :class="[
            index % 2 === 0 ? 'bg-white' : index % 1 === 0 ? 'bg-white' : '',
          ]"
=======
                  999
                </template>
              </v-card-item></v-card
            >
          </v-hover></v-col
>>>>>>> c44cc7f30e8a49f32e002cec10eb211f791cefcc
        >
          <td>{{ item.mat_id }}</td>
          <td>{{ item.mat_name }}</td>
          <td>{{ item.mat_quantity }}</td>
          <td>{{ item.mat_unit }}</td>
          <td>{{ item.mat_price_per_unit }}</td>
          <td>
            <v-icon
              icon="mdi-coffee-off"
              v-if="item.mat_quantity === 0"
              class="ma-2"
              color="red-darken-2"
            >
            </v-icon>
            <v-icon
              icon=" mdi-alert"
              v-else-if="item.mat_quantity <= item.mat_min_quantity"
              class="ma-2"
              color="orange-accent-3"
            >
            </v-icon>
            <v-icon
              icon="mdi-coffee-maker-check"
              v-else
              class="ma-2"
              color="green-darken-1"
            >
            </v-icon>
          </td>

<<<<<<< HEAD
          <td>
            <v-btn
              class="ma-2"
              variant="text"
              icon="mdi-pencil-outline"
              color="green"
              @click="materialStore.fixMaterial(item)"
            ></v-btn>
            <v-btn
              class="ma-2"
              variant="text"
              icon="mdi-delete-circle"
              color="red"
              @click="deleteMaterial(item.mat_id!)"
            ></v-btn>
          </td>
        </tr>
      </tbody>
    </v-table>
  </v-container>
  <ConfirmDialog ref="confirmDlg"></ConfirmDialog>
  <v-contaimer></v-contaimer>
=======
        <v-col cols="4">
          <v-hover v-slot="{ isHovering, props }" close-delay="200"
            ><v-card
              :elevation="isHovering ? 6 : 2"
              :class="{ 'on-hover': isHovering }"
              class="mx-auto"
              v-bind="props"
              width="250px"
              height="90px"
              color="red-lighten-5"
            >
              <v-card-item title="จำนวนสินค้าที่หมดแล้ว">
                <template v-slot:subtitle>
                  <v-icon
                    icon="mdi-coffee-off"
                    size="30"
                    color="red-darken-4"
                    class="me-1 pb-1"
                  ></v-icon>
                </template> </v-card-item
            ></v-card>
          </v-hover>
        </v-col>
      </v-row>
    </v-container>

    <v-container>
      <v-row>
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

        <v-spacer></v-spacer>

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
          <v-btn
            class="ma-5"
            @click="materialStore.navDraw = true"
            color="green"
            ><v-icon icon="mdi-package-variant-plus" size="35"></v-icon>
          </v-btn>
          <v-btn width="" color="green"
            ><v-icon icon="mdi-file-check-outline" size="35"></v-icon
          ></v-btn>
        </v-col>
      </v-row>
    </v-container>

    <!-- Show List Stock -->
    <v-container>
      <v-table fixed-header height="480px" class="rounded-lg">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Quantity</th>
            <th>Unit</th>
            <th>Price Per Unit</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody
          v-for="(item, index) of materialStore.materials"
          :key="item.mat_id"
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
            <td>{{ item.mat_id }}</td>
            <td>{{ item.mat_name }}</td>
            <td>{{ item.mat_quantity }}</td>
            <td>{{ item.mat_unit }}</td>
            <td>{{ item.mat_price_per_unit }}</td>
            <td>
              <v-icon
                icon="mdi-coffee-off"
                v-if="item.mat_quantity === 0"
                class="ma-2"
                color="red-darken-2"
              >
              </v-icon>
              <v-icon
                icon=" mdi-alert"
                v-else-if="item.mat_quantity <= item.mat_min_quantity"
                class="ma-2"
                color="orange-accent-3"
              >
              </v-icon>
              <v-icon
                icon="mdi-coffee-maker-check"
                v-else
                class="ma-2"
                color="green-darken-1"
              >
              </v-icon>
            </td>

            <td>
              <v-btn
                class="ma-2"
                variant="text"
                icon="mdi-pencil-outline"
                color="green"
                @click="materialStore.fixMaterial(item)"
              ></v-btn>
              <v-btn
                class="ma-2"
                variant="text"
                icon="mdi-delete-circle"
                color="red"
                @click="deleteMaterial(item.mat_id!)"
              ></v-btn>
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-container>
    <ConfirmDialog ref="confirmDlg"></ConfirmDialog>
    <v-contaimer></v-contaimer>
  </v-img>
>>>>>>> c44cc7f30e8a49f32e002cec10eb211f791cefcc
</template>

<style scoped>
.green-bg {
  background-color: #d8f3dc;
}

.blue-bg {
  background-color: #cfe1f2;
}
</style>
