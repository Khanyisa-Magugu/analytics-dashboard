<template>
  <div class="card">
    <p class="title">Traffic sources</p>
    <div class="legend">
      <span v-for="(l, i) in sourceData.labels" :key="l">
        <i class="dot" :style="{ background: sourceData.colors[i] }"></i>
        {{ l }} {{ sourceData.values[i] }}%
      </span>
    </div>
    <div class="wrap"><canvas ref="el"></canvas></div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Chart, registerables } from 'chart.js'
import { sourceData } from '../data/dashboardData.js'

Chart.register(...registerables)
const el = ref(null)

onMounted(() => {
  new Chart(el.value, {
    type: 'doughnut',
    data: {
      labels: sourceData.labels,
      datasets: [{ data: sourceData.values, backgroundColor: sourceData.colors, borderWidth: 0, hoverOffset: 4 }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '68%',
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: ctx => ctx.label + ': ' + ctx.parsed + '%' } },
      },
    },
  })
})
</script>

<style scoped>
.card   { background: #fff; border: 0.5px solid #ddd; border-radius: 12px; padding: 1rem 1.25rem; }
.title  { font-size: 14px; font-weight: 500; margin: 0 0 10px; color: #111; }
.legend { display: flex; flex-wrap: wrap; gap: 8px; font-size: 12px; color: #666; margin-bottom: 12px; }
.legend span { display: flex; align-items: center; gap: 4px; }
.dot    { display: inline-block; width: 10px; height: 10px; border-radius: 2px; font-style: normal; }
.wrap   { position: relative; width: 100%; height: 180px; }
</style>