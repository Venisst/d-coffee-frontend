<script lang="ts" setup>
import { useCheckMaterialStore } from "@/stores/checkMaterislDetail";
import { useMaterialStore } from "@/stores/material.js";
import { ref } from "vue";
import type { VForm } from "vuetify/components";
import CheckMatNav from "./CheckMatNav.vue";
const form = ref<VForm | null>(null);
const materialStore = useMaterialStore();
const checkMatStore = useCheckMaterialStore();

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
    v-model="checkMatStore.navDrawCheckMat"
    location="right"
    width="450"
  >
    <v-card class="ma-5" width="400" color="brown-darken-1" rounded="lg">
      <v-card-title>Check Material</v-card-title>
      <v-card-text>
        <v-form ref="form">
          <v-row>
            <v-col cols="12">
              <v-text-field
                variant="outlined"
                color="brown-darken-3"
                label="Material Name*"
                required
                v-model="materialStore.editMaterial.mat_name"
                :rules="[(v) => !!v || 'Item is require']"
              ></v-text-field>
            </v-col>

            <v-col cols="12">
              <v-text-field
                variant="outlined"
                color="brown-darken-3"
                label="Check Material Quantity Last"
                v-model="materialStore.editMaterial.mat_quantity"
              ></v-text-field>
            </v-col>

            <v-col cols="12">
              <v-text-field
                variant="outlined"
                color="brown-darken-3"
                label="Check Material remain*"
                v-model="materialStore.editMaterial.mat_quantity"
              ></v-text-field>
            </v-col>
          </v-row>
        </v-form>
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
