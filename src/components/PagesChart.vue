<template>
  <div class="card">
    <p class="title">Top pages</p>
    <div class="wrap"><canvas ref="el"></canvas></div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Chart, registerables } from 'chart.js'
import { pagesData } from '../data/dashboardData.js'

Chart.register(...registerables)
const el = ref(null)

onMounted(() => {
  new Chart(el.value, {
    type: 'bar',
    data: {
      labels: pagesData.labels,
      datasets: [{ label: 'Visits', data: pagesData.values, backgroundColor: '#185FA5', borderRadius: 4 }],
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: ctx => ctx.parsed.x.toLocaleString() + ' visits' } },
      },
      scales: {
        x: { ticks: { callback: v => (v / 1000).toFixed(0) + 'K', font: { size: 11 } }, grid: { color: 'rgba(0,0,0,0.05)' }, border: { display: false } },
        y: { ticks: { font: { size: 12 } }, grid: { display: false } },
      },
    },
  })
})
</script>

<style scoped>
.card  { background: #fff; border: 0.5px solid #ddd; border-radius: 12px; padding: 1rem 1.25rem; }
.title { font-size: 14px; font-weight: 500; margin: 0 0 12px; color: #111; }
.wrap  { position: relative; width: 100%; height: 200px; }
</style>