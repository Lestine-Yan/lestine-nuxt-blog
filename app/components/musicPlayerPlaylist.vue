<template>
  <div class="absolute bottom-full left-0 mb-2 w-full max-h-56 overflow-y-auto rounded-xl border border-paper/90 bg-paper/90 p-1.5 shadow-lg backdrop-blur-lg">
    <p v-if="!songs.length" class="py-4 text-center text-sm text-ink-muted">暂无歌曲</p>
    <ul v-else>
      <li v-for="(s, i) in songs" :key="s.id">
        <div
          class="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 transition"
          :class="s.id === currentId ? 'bg-accent-soft' : 'hover:bg-accent-soft/60'"
          @click="$emit('select', i)"
        >
          <img :src="songCover(s)" class="h-9 w-9 shrink-0 rounded object-cover" loading="lazy" alt="">
          <div class="min-w-0 flex-1">
            <p class="truncate text-sm" :class="s.id === currentId ? 'font-medium text-accent-deep' : ''">{{ s.title }}</p>
            <p class="truncate text-xs text-ink-muted">{{ s.artist }}</p>
          </div>
          <span class="shrink-0 text-xs text-ink-muted">{{ formatDuration(s.duration_seconds) }}</span>
          <NuxtLink
            :to="`/music/${s.id}`"
            class="shrink-0 text-ink-placeholder transition hover:text-accent-ink"
            aria-label="查看歌曲感想"
            @click.stop
          >
            <svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M9 3v10.55A4 4 0 1 0 11 17V7h6V3z"/></svg>
          </NuxtLink>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import type { SongListItem } from '~/types/margaret'

defineProps<{
  songs: SongListItem[]
  currentId?: number
}>()

defineEmits<{
  select: [index: number]
}>()
</script>
