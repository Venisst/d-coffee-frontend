<script lang="ts" setup>
import { useMaterialStore } from "@/stores/materia";

const materialStore = useMaterialStore();
</script>

<template>
  <v-navigation-drawer
    v-model="materialStore.navDraw"
    location="right"
    width="450"
  >
    <v-card>
      <!-- <v-card-title>
        <span class="text-h5">User Profile</span>
      </v-card-title> -->
      <v-card-text>
        <v-container>
          <v-row>
            <v-col cols="12">
              <v-text-field label="Name*" required></v-text-field>
            </v-col>
            <v-col cols="12">
              <v-text-field label="ID Material"></v-text-field>
            </v-col>
            <v-col cols="12">
              <v-text-field label="Material Min*" required></v-text-field>
            </v-col>
            <v-col cols="12">
              <v-text-field label="Material Quantity*" required></v-text-field>
            </v-col>
            <v-col cols="12">
              <v-text-field label="Material Unit*" required></v-text-field>
            </v-col>
            <v-col cols="12">
              <v-text-field
                label="Material Price Per Unit*"
                required
              ></v-text-field>
            </v-col>
          </v-row>
        </v-container>
        <small>*indicates required field</small>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn
          color="blue-darken-1"
          variant="text"
          @click="materialStore.navDraw = false"
        >
          Close
        </v-btn>
        <v-btn
          color="blue-darken-1"
          variant="text"
          @click="materialStore.navDraw = false"
        >
          Save
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-navigation-drawer>
</template>
