<template>
  <div class="card">
    <div class="top">
      <p class="title">Revenue over time</p>
      <div class="legend">
        <span><i class="dot" style="background:#185FA5"></i> Revenue</span>
        <span><i class="dot dashed" style="background:#0F6E56"></i> Target</span>
      </div>
    </div>
    <div class="wrap"><canvas ref="el"></canvas></div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Chart, registerables } from 'chart.js'
import { revenueData } from '../data/dashboardData.js'

Chart.register(...registerables)
const el = ref(null)

onMounted(() => {
  new Chart(el.value, {
    type: 'line',
    data: {
      labels: revenueData.labels,
      datasets: [
        {
          label: 'Revenue',
          data: revenueData.revenue,
          borderColor: '#185FA5',
          backgroundColor: 'rgba(24,95,165,0.08)',
          fill: true, tension: 0.4, pointRadius: 0, borderWidth: 2,
        },
        {
          label: 'Target',
          data: revenueData.target,
          borderColor: '#0F6E56',
          borderDash: [4, 3],
          backgroundColor: 'transparent',
          tension: 0, pointRadius: 0, borderWidth: 1.5,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false }, tooltip: { mode: 'index', intersect: false } },
      scales: {
        x: { ticks: { maxTicksLimit: 6, font: { size: 11 } }, grid: { display: false } },
        y: { ticks: { callback: v => 'R' + v + 'K', font: { size: 11 } }, grid: { color: 'rgba(0,0,0,0.05)' }, border: { display: false } },
      },
    },
  })
})
</script>

<style scoped>
.card { background: #fff; border: 0.5px solid #ddd; border-radius: 12px; padding: 1rem 1.25rem; }
.top  { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
.title { font-size: 14px; font-weight: 500; margin: 0; color: #111; }
.legend { display: flex; gap: 12px; font-size: 12px; color: #888; }
.legend span { display: flex; align-items: center; gap: 5px; }
.dot { display: inline-block; width: 10px; height: 10px; border-radius: 2px; font-style: normal; }
.wrap { position: relative; width: 100%; height: 220px; }
</style>