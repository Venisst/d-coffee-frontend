<script setup lang="ts">
// import Graph from "@/components/Graph.vue.js";
// import Chart from "@/components/Chart.vue.js";
// import Butterfly from "@/components/Butterfly.vue.js";
import Linegraph from "@/components/Chartgraph/Linegraph.vue";
import Chart from "@/components/Chartgraph/Chart.vue";
import Graph from "@/components/Chartgraph/Graph.vue";
</script>
<template>
  <v-layout class="bg-color">
  <v-container>
    <v-row justify="center">
      <v-col cols="12">
        <v-card width=" 70%" height="100%" variant="outlined">
          <v-card-text class="text-center">
            <v-layout style="height: 50px; width: 25cm">
              <v-bottom-navigation active>
                <!-- v-model="value" -->
                <v-btn>ยอดขายเดือนนี้</v-btn>

                <v-btn>ยอดขายต่อปี</v-btn>

                <v-btn>ยอดขายย้อนหลัง</v-btn>
              </v-bottom-navigation>
            </v-layout>
            <div>
              <p class="text-align: left">ยอดขาย</p>
            </div>

            <Linegraph></Linegraph>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-row>
      <v-col>
        <v-card class="mx-auto" width="100%" height="100%" variant="outlined">
          <v-card-text class="text-center" ma-5 pa-5>
            <Graph></Graph>
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="6">
        <v-card class="mx-auto" width="100%" height="100%" variant="outlined">
          <v-card-text class="text-center" ma-5 pa-5>
            <Chart></Chart>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</v-layout>
</template>

<style scoped>
/* .bg {
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 1) 0%,
    rgba(214, 180, 111, 1) 50%,
    rgba(112, 59, 59, 1) 100%
  );
} */

.bg-color {
  background-color: #ffffff;
  min-height: 93vh;
}
</style>
