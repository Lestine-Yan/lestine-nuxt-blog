<template>
  <li>
    <a
      :href="`#${item.id}`"
      :title="item.text"
      class="block truncate rounded-r py-1 pr-2 text-xs transition-colors duration-200"
      :class="activeId === item.id
        ? 'bg-accent-soft font-medium text-accent-deep'
        : 'text-ink-muted hover:bg-accent-soft/60 hover:text-accent-ink'"
      @click.prevent="emit('select', item.id)"
    >
      {{ item.text }}
    </a>
    <ul
      v-if="item.children?.length"
      class="ml-2 border-l border-accent-bright/30 pl-2"
    >
      <TocNode
        v-for="child in item.children"
        :key="child.id"
        :item="child"
        :active-id="activeId"
        @select="emit('select', $event)"
      />
    </ul>
  </li>
</template>

<script setup lang="ts">
interface TocNodeItem {
  id: string
  text: string
  depth: number
  children?: TocNodeItem[]
}

defineProps<{
  item: TocNodeItem
  activeId: string
}>()

const emit = defineEmits<{
  (e: 'select', id: string): void
}>()
</script>
