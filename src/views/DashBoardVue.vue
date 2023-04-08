<script setup lang="ts">
import ButterfyyChart from "@/components/ButterfyyChart.vue";
</script>
<template>
  <div>
    <!-- ขนาดการ์ดใหญ่ -->
    <v-card class="mt-15 pa-10 ma-16" height="450px" width="1250px">
      <v-container>
        <v-row>
          <!-- ขนาด -->
          <v-col cols="4" pa-10>
            <ButterfyyChart></ButterfyyChart>
          </v-col>
        </v-row>
      </v-container>
    </v-card>
    <Chart></Chart>
  </div>
</template>

<style scoped></style>
