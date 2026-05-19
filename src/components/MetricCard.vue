<template>
  <div class="card">
    <p class="label">{{ label }}</p>
    <p class="value">{{ value }}</p>
    <p class="delta" :class="trend">{{ trend === 'up' ? '↑' : '↓' }} {{ delta }}</p>
  </div>
</template>

<script setup>
defineProps({
  label: String,
  value: String,
  delta: String,
  trend: String,
})
</script>

<style scoped>
.card {
  background: #f0efea;
  border-radius: 8px;
  padding: 1rem;
}
.label {
  font-size: 11px;
  color: #888;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin: 0 0 6px;
}
.value {
  font-size: 22px;
  font-weight: 500;
  color: #111;
  margin: 0 0 4px;
}
.delta { font-size: 12px; margin: 0; }
.delta.up   { color: #0F6E56; }
.delta.down { color: #993C1D; }
</style>