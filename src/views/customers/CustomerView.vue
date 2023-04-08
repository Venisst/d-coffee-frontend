<script lang="ts" setup>
import { useCustomerStore } from "@/stores/customer";
import { onMounted, ref } from "vue";
import CustomerDialog from "./CustomerDialog.vue";
import ConfirmDialog from "../ConfirmDialog.vue";

const customerStore = useCustomerStore();
const confirmDlg = ref();
onMounted(async () => {
  await customerStore.getCustomers();
});

const deleteCustomer = async (id: number) => {
  try {
    await confirmDlg.value.openDialog(
      "Please Confirm",
      `คุณต้องการลบ ${id} หรือไม่`
    );
    await customerStore.deleteCustomer(id);
  } catch (e) {
    /* empty */
  }
};

const show = ref(false);

const tab = ref(null);
</script>

<template>

  <v-layout class="bg-color">
    <v-row>
      <CustomerDialog></CustomerDialog>

      <v-container>
        <v-row>
          <v-col cols="6"></v-col>
          <v-col class="ml-15">

            <v-text-field
              density="compact"
              variant="solo"
              label="Search"
              append-inner-icon="mdi-magnify"
              single-line
              hide-details
              style="width: 300px"
            ></v-text-field>
          </v-col>
          <v-col class=""
            ><v-btn @click="customerStore.dialog = true" class="botton"
              ><v-icon icon="mdi-account-multiple-plus" size="25" color="white">
              </v-icon> </v-btn
          ></v-col>
        </v-row>
      </v-container>

      <!-- งาน -->
      <v-row>
        <v-col>
          <v-window v-model="tab">
            <v-window-item v-for="i in 3" :key="i" :value="i">
              <v-container fluid>
                <v-row>
                  <!-- วนโชว์การ์ด -->
                  <v-col
                    v-for="item in customerStore.customers"
                    :key="item.id"
                    cols="0"
                  >
                    <!-- ลูกเล่นการ์ด -->
                    <v-hover v-slot="{ isHovering, props }">
                      <!-- การ์ดทั้งหมด -->
                      <v-card
                        :elevation="isHovering ? 16 : 2"
                        :class="{ 'on-hover': isHovering }"
                        class="mx-auto"
                        max-width="900"
                        v-bind="props"
                      >
                        <!-- ชื่อ -->
                        <v-card-text
                          ><p class="text-h5 text--primary">
                            {{ item.name }}
                          </p></v-card-text
                        >

                        <v-card-text>
                          <v-row>
                            <v-col>{{ item.id }}</v-col>

                            <v-col>{{ item.name }}</v-col>
                            <v-col>{{ item.tel }}</v-col>

                            <v-btn
                              class="ma-2"
                              variant="text"
                              icon="mdi-pencil-outline"
                              color="green"
                              @click="customerStore.editCustomer(item)"
                            ></v-btn>
                            <v-btn
                              class="ma-2"
                              variant="text"
                              icon="mdi-delete-circle"
                              color="red"
                              @click="deleteCustomer(item.id!)"
                            ></v-btn>
                          </v-row>
                        </v-card-text>
                      </v-card>
                    </v-hover>
                  </v-col>
                </v-row>
              </v-container>
            </v-window-item>
          </v-window>
        </v-col>
      </v-row>

      <ConfirmDialog ref="confirmDlg"></ConfirmDialog>
    </v-row>
  </v-layout>
</template>

<style scoped>
.botton {
  background-color: rgb(36, 186, 13);
}

.botton:hover {
  background-color: rgb(34, 122, 20);
}

.bg-color {
  background-color: rgb(193, 149, 112);
  min-height: 93vh;
}
</style>
