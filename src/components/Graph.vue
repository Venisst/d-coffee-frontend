<script setup lang="ts">
import Chart, { type ChartConfiguration, type ChartItem } from "chart.js/auto";
import { onMounted } from "vue";
const labels = ["January", "February", "March", "April", "May", "June", "July"];

const data = {
    labels: labels,
    datasets: [
        {
            label: "My First dataset",
            backgroundColor: "rgb(255, 99, 132)",
            borderColor: "rgb(255, 99, 132)",
            data: [0, 10, 5, 2, 20, 30, 45, 60],
        },
    ],
};
const config: ChartConfiguration = {
    type: "line",
    data: data,
    options: {},
};
onMounted(() => {
    const canvaTag = <ChartItem>document.getElementById("myChart")
    const myChart = new Chart(
        canvaTag,
        config
    );
});
</script>
<template>
    <div><canvas id="myChart" height="100px" width="100px"></canvas></div>
</template>
