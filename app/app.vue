<template>
  <div class="relative min-h-screen overflow-hidden">
    <!-- 背景层：坐标轴 + 呼吸虚线 + 参数曲线小猪（见 components/siteBackground.vue） -->
    <SiteBackground />
    <!-- layout=default -->
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
    <!-- 全局音乐播放浮窗（左下角，见 components/musicPlayer.vue） -->
    <MusicPlayer />
  </div>
</template>

<style>
/* 全局样式 */
html {
  overflow-y: auto;
  scrollbar-gutter: stable;
  scrollbar-color: rgb(var(--accent) / 0.5) transparent;
}

::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: rgb(var(--accent) / 0.5);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgb(var(--accent) / 0.8);
}

/* 鼠标选中文本：淡紫底，字体颜色保持不变 */
::selection {
  background: rgb(var(--accent-soft));
}
</style>
