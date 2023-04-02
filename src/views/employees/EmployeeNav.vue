<script lang="ts" setup>
import { useEmployeeStore } from "@/stores/employee";
import { ref } from "vue";
import type { VForm } from "vuetify/components";
const form = ref<VForm | null>(null);
const employeeStore = useEmployeeStore();
async function save() {
  const { valid } = await form.value!.validate();
  if (valid) {
    await employeeStore.saveEmployee();
  }
}
</script>

<template>
  <v-navigation-drawer
    elevation="7"
    v-model="employeeStore.navDraw"
    location="right"
    width="450"
  >
    <v-card rounded="lg">
      <!-- <v-card-title>
        <span class="text-h5">User Profile</span>
      </v-card-title> -->
      <v-card-text>
        <v-form ref="form">
          <v-container>
            <v-row>
              <v-col cols="12">
                <v-text-field
                  label="Name*"
                  required
                  v-model="employeeStore.editedEmployee.name"
                  :rules="[
                    (v) => !!v || 'Item is required',
                    (v) => v.length >= 3 || 'Length must more than 3',
                  ]"
                ></v-text-field>
              </v-col>

              <v-col cols="12">
                <v-text-field
                  label="Address*"
                  required
                  v-model="employeeStore.editedEmployee.address"
                  :rules="[(v) => !!v || 'Item is required']"
                ></v-text-field>
              </v-col>

              <v-col cols="12">
                <v-text-field
                  label="Tel.*"
                  required
                  v-model="employeeStore.editedEmployee.tel"
                  :rules="[
                    (v) => !!v || 'Item is required',
                    (v) => v.length == 10 || 'Length must be lenght 10',
                  ]"
                ></v-text-field>
              </v-col>

              <v-col cols="12">
                <v-text-field
                  label="E-mail*"
                  required
                  v-model="employeeStore.editedEmployee.email"
                  :rules="[
                    (v) => !!v || 'Item is required',
                    (v) =>
                      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(v) ||
                      'Email is not valid!!',
                  ]"
                ></v-text-field>
              </v-col>

              <v-col cols="12">
                <v-select
                  :items="['Cashier', 'Barista', 'Waitress', 'Chef']"
                  label="Position"
                  v-model="employeeStore.editedEmployee.position"
                  required
                  :rules="[(v) => !!v || 'Item is required']"
                ></v-select>
              </v-col>

              <v-col cols="12">
                <v-text-field
                  label="Hourly wage"
                  required
                  v-model="employeeStore.editedEmployee.wage"
                  :rules="[(v) => !!v || 'Item is required']"
                ></v-text-field>
              </v-col>

              <v-col cols="12">
                <v-file-input
                  v-model="employeeStore.editedEmployee.files"
                  accept="image/*"
                  label="Image Input"
                ></v-file-input>
              </v-col>
            </v-row> </v-container
        ></v-form>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn
          class="ma-2"
          icon="mdi-close-circle"
          color="red-lighten-2"
          size="x-large"
          @click="employeeStore.navDraw = false"
        ></v-btn>
        <v-btn
          class="ma-2"
          icon="mdi-checkbox-marked-circle"
          color="green-lighten-1"
          size="x-large"
          @click="save"
        >
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-navigation-drawer>
</template>
