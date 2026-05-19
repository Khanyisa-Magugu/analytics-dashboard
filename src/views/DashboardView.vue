<template>
  <div class="dashboard">

    <div class="header">
      <div>
        <p class="eyebrow">Analytics</p>
        <h1>Overview Dashboard</h1>
      </div>
      <select>
        <option>Last 7 days</option>
        <option selected>Last 30 days</option>
        <option>Last 90 days</option>
      </select>
    </div>

    <div class="metrics">
      <MetricCard
        v-for="m in metrics"
        :key="m.label"
        :label="m.label"
        :value="m.value"
        :delta="m.delta"
        :trend="m.trend"
      />
    </div>

    <div class="row-top">
      <RevenueChart />
      <SourceChart />
    </div>

    <div class="row-bottom">
      <PagesChart />
      <ActivityFeed />
    </div>

  </div>
</template>

<script setup>
import MetricCard   from '../components/MetricCard.vue'
import RevenueChart from '../components/RevenueChart.vue'
import SourceChart  from '../components/SourceChart.vue'
import PagesChart   from '../components/PagesChart.vue'
import ActivityFeed from '../components/ActivityFeed.vue'
import { metrics }  from '../data/dashboardData.js'
</script>

<style scoped>
.dashboard  { max-width: 1200px; margin: 0 auto; padding: 2rem 1.5rem; background: #fafaf8; min-height: 100vh; font-family: sans-serif; }
.header     { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
.eyebrow    { font-size: 11px; color: #aaa; text-transform: uppercase; letter-spacing: 0.08em; margin: 0 0 4px; }
h1          { font-size: 22px; font-weight: 500; margin: 0; color: #111; }
select      { font-size: 13px; padding: 6px 10px; border-radius: 8px; border: 0.5px solid #ccc; background: #fff; cursor: pointer; }
.metrics    { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 12px; margin-bottom: 1.5rem; }
.row-top    { display: grid; grid-template-columns: 2fr 1fr; gap: 16px; margin-bottom: 16px; }
.row-bottom { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }

@media (max-width: 768px) {
  .row-top, .row-bottom { grid-template-columns: 1fr; }
}
</style>