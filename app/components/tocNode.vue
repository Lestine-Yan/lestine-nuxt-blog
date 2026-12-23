<template>
  <li>
    <a
      :href="`#${item.id}`"
      :title="item.text"
      class="block truncate rounded-r py-1 pr-2 text-xs transition-colors duration-200"
      :class="activeId === item.id
        ? 'bg-[#FBF5FE] font-medium text-[#7E6AD0]'
        : 'text-gray-500 hover:bg-[#FBF5FE]/60 hover:text-[#7E6AD0]'"
      @click.prevent="emit('select', item.id)"
    >
      {{ item.text }}
    </a>
    <ul
      v-if="item.children?.length"
      class="ml-2 border-l border-[#AC9EE5]/30 pl-2"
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
