<<<<<<< HEAD
<script setup lang="ts"></script>
<template>
  <div>
    <!-- ขนาดการ์ดใหญ่ -->
    <v-card class="mt-15 pa-10 ma-16" height="450px" width="1250px">
      <v-container>
        <v-row>
          <!-- ขนาด -->
          <v-col cols="4" pa-10> </v-col>
        </v-row>
      </v-container>
    </v-card>
  </div>
=======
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
>>>>>>> f6622329bb88fd98285a08fd886cd617a1cc4ac4
</template>
<style scoped></style>
