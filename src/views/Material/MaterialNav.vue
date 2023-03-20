<script lang="ts" setup>
import { useMaterialStore } from "@/stores/materia";
import { ref } from "vue";
import type { VForm } from "vuetify/components";
const form = ref<VForm | null>(null);
const materialStore = useMaterialStore();
async function save() {
  const { valid } = await form.value!.validate();
  if (valid) {
    await materialStore.saveMaterial();
  }
}
</script>

<template>
  <v-navigation-drawer
    elevation="7"
    v-model="materialStore.navDraw"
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
                  variant="outlined"
                  color="brown-darken-3"
                  label="Name*"
                  required
                  v-model="materialStore.editMaterial.mat_name"
                  :rules="[
                    (v) => !!v || 'Item is require',
                    (v) => v.length >= 3 || 'Length must more than 3',
                  ]"
                ></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-text-field
                  variant="outlined"
                  color="brown-darken-3"
                  label="Material Min*"
                  required
                  v-model="materialStore.editMaterial.mat_min_quantity"
                  :rules="[(v) => !!v || 'Item is require']"
                ></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-text-field
                  variant="outlined"
                  color="brown-darken-3"
                  label="Material Quantity*"
                  required
                  v-model="materialStore.editMaterial.mat_quantity"
                  :rules="[(v) => !!v || 'Item is require']"
                ></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-text-field
                  variant="outlined"
                  color="brown-darken-3"
                  label="Material Unit*"
                  required
                  v-model="materialStore.editMaterial.mat_unit"
                  :rules="[(v) => !!v || 'Item is require']"
                ></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-text-field
                  variant="outlined"
                  color="brown-darken-3"
                  label="Material Price Per Unit*"
                  required
                  v-model="materialStore.editMaterial.mat_price_per_unit"
                  :rules="[(v) => !!v || 'Item is require']"
                >
                </v-text-field>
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
          @click="materialStore.navDraw = false"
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
