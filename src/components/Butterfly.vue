<script setup lang="ts">
// D:\WebPro\D-coffee\frontend-project\src\utils.js
import Chart, { type ChartConfiguration, type ChartItem } from "chart.js/auto";
import { onMounted } from "vue";

// D:\WebPro\D-coffee\frontend-project\src\utils\utils.js
const labels = ["January", "February", "March", "April", "May", "June"];
const DATA_COUNT = 7;
const NUMBER_CFG = { count: DATA_COUNT, min: -100, max: 100 };
// const labels = months({ count: 7 });
const data = {
    labels: labels,
    datasets: [
        {
            label: 'Database1',
            fill: false,
            backgroundColor: [
                'rgba(255, 99, 132, 0.2)',
                'rgba(255, 159, 64, 0.2)',
                'rgba(255, 205, 86, 0.2)',
                'rgba(75, 192, 192, 0.2)',
                'rgba(54, 162, 235, 0.2)',
                'rgba(153, 102, 255, 0.2)',
                'rgba(201, 203, 207, 0.2)'
            ],
            borderColor: [
                'rgb(255, 99, 132)',
                'rgb(255, 159, 64)',
                'rgb(255, 205, 86)',
                'rgb(75, 192, 192)',
                'rgb(54, 162, 235)',
                'rgb(153, 102, 255)',
                'rgb(201, 203, 207)'
            ],
            borderWidth: 1
        }]
};
const config: ChartConfiguration = {
    type: 'bar',
    data: data,
    options: {
        indexAxis: 'y',
        elements: {
            bar: {
                borderWidth: 2,
            }
        },
        responsive: true,
        plugins: {
            legend: {
                position: 'right',
            },
            title: {
                display: true,
                text: 'Chart.js Horizontal Bar Chart'
            }
        }
    },

};
onMounted(() => {
    const canvaTag = <ChartItem>document.getElementById("butchart")
    const butchart = new Chart(
        canvaTag,
        config
    );
});
</script>
<template>
    <div><canvas id="butchart" height="50px" width="50px"></canvas></div>
</template>
