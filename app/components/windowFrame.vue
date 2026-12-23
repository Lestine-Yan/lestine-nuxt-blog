<template>
  <!-- 内容窗口：透明、无边框、无阴影，直接融入全局背景；仅保留宽度与内边距约束阅读列 -->
  <div class="w-full px-4 md:px-6 py-24 md:py-28 flex justify-center">
    <!-- narrow 详情页在 xl 出现目录 aside 时向右拓宽（43rem 正文 + 2rem 间距 + 11rem 目录 = 56rem，加左右 p-10 共 61rem），正文列宽度保持不变 -->
    <div :class="['w-full p-6 md:p-10 animate-fade-up transition-[max-width] duration-300 ease-in-out', narrow ? 'max-w-3xl xl:has-[aside]:max-w-[61rem] xl:has-[aside]:transition-none' : 'max-w-4xl']">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  /** 详情页用窄一些的宽度以提升阅读体验 */
  narrow?: boolean
}>()
</script>

<style scoped>
@import '~/assets/animates.css';
</style>
