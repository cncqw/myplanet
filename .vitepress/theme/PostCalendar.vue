<script setup lang="ts">
import { data as posts } from './posts.data'

const counts = new Map<string, number>()
for (const { date } of posts) {
  if (date) counts.set(date, (counts.get(date) ?? 0) + 1)
}

const dayLength = 86_400_000
const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' }).format(new Date())
const end = new Date(today)
const weekday = (end.getUTCDay() + 6) % 7
const start = end.getTime() - (52 * 7 + weekday) * dayLength
const days = Array.from({ length: 53 * 7 }, (_, index) => {
  const date = new Date(start + index * dayLength).toISOString().slice(0, 10)
  return { date, count: counts.get(date) ?? 0 }
})
const activeDays = days.filter(({ date, count }) => date <= today && count > 0).length
</script>

<template>
  <section class="post-calendar" aria-labelledby="post-calendar-title">
    <div class="calendar-scroll" tabindex="0" role="region" aria-label="按周排列的文章发布日历">
      <div class="calendar-grid" aria-hidden="true">
        <span
          v-for="{ date, count } in days"
          :key="date"
          class="day"
          :class="{ active: date <= today && count > 0, future: date > today }"
          :title="`${date} · ${count} 篇文章`"
        />
      </div>
    </div>
    <p>过去 53 周中有 {{ activeDays }} 天发布了文章</p>
  </section>
</template>

<style scoped>
.post-calendar { margin-bottom: 2rem; }
.post-calendar h2 { margin-bottom: 0.5rem; font-size: 1rem; font-weight: 650; }
.post-calendar p { margin-top: 0.5rem; color: var(--vp-c-text-2); font-size: 0.8125rem; }
.calendar-scroll { overflow-x: auto; }
.calendar-grid {
  display: grid;
  grid-template: repeat(7, auto) / repeat(53, minmax(8px, 1fr));
  grid-auto-flow: column;
  gap: 3px;
  max-width: 48rem;
}
.day {
  aspect-ratio: 1;
  border-radius: 2px;
  background-color: var(--vp-c-default-soft);
}
.day.active { background-color: var(--vp-c-brand-1); }
.day.future { visibility: hidden; }
</style>
