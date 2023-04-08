<script setup lang="ts">
import Graph from "@/components/Graph.vue";
import Chart from "@/components/Chart.vue";
import Butterfly from "@/components/Butterfly.vue";
</script>
<template>
  <v-container>
    <v-row align="center" cols="12">
      <v-col cols="6">
        <Chart></Chart>
      </v-col>
      <v-col cols="6">
        <Graph></Graph>
      </v-col>
      <v-col cols="6">
        <!-- <Butterfly></Butterfly> -->
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped></style>
