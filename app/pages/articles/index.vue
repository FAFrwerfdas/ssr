<script setup lang="ts">
import { ARTICLES } from '../../../shared/data/articles'

definePageMeta({ layout: 'public' })

usePageSeo({
  title: 'База знаний и статьи — WorkFlow',
  description: 'Технические статьи и регламенты работы в системе управления заявками WorkFlow.',
  path: '/articles',
})
</script>

<template>
  <div>
    <h1 style="font-size: 30px; margin-bottom: 10px">База знаний</h1>
    <p style="color: var(--text-secondary); margin-bottom: 28px">
      Документация по работе с заявками, ролями и SLA.
    </p>

    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px">
      <NuxtLink
        v-for="art in ARTICLES"
        :key="art.slug"
        :to="`/articles/${art.slug}`"
        class="card"
      >
        <div style="display: flex; justify-content: space-between; margin-bottom: 10px">
          <span class="badge status-assigned">{{ art.category }}</span>
          <span style="font-size: 12px; color: var(--text-secondary)">{{ art.readTime }}</span>
        </div>
        <h2 style="font-size: 18px; margin-bottom: 8px">{{ art.title }}</h2>
        <p style="font-size: 14px; color: var(--text-secondary)">{{ art.description }}</p>
      </NuxtLink>
    </div>
  </div>
</template>
