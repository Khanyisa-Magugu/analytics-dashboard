<template>
  <div class="card">
    <div class="top">
      <p class="title">Recent activity</p>
      <span class="live">● Live</span>
    </div>
    <ul>
      <li v-for="(item, i) in activityFeed" :key="i">
        <div class="icon">{{ item.icon }}</div>
        <div class="body">
          <p class="text">{{ item.text }}</p>
          <p class="time">{{ item.time }}</p>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { activityFeed } from '../data/dashboardData.js'
</script>

<style scoped>
.card { background: #fff; border: 0.5px solid #ddd; border-radius: 12px; padding: 1rem 1.25rem; }
.top  { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
.title { font-size: 14px; font-weight: 500; margin: 0; color: #111; }
.live  { font-size: 11px; color: #0F6E56; }
ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px; }
li { display: flex; align-items: flex-start; gap: 10px; }
.icon { width: 28px; height: 28px; border-radius: 8px; background: #f0efea; display: flex; align-items: center; justify-content: center; font-size: 14px; flex-shrink: 0; }
.body { flex: 1; min-width: 0; }
.text { font-size: 13px; margin: 0; color: #111; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.time { font-size: 11px; margin: 2px 0 0; color: #aaa; }
</style>