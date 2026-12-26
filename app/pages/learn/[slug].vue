<template>
  <div>
    <!-- 返回 -->
    <NuxtLink to="/learn" class="inline-flex items-center text-accent-ink hover:opacity-70 transition mb-6 text-sm">← 返回随笔</NuxtLink>

    <!-- 加载中 -->
    <div v-if="pending && !article" class="text-center text-ink-muted py-16">加载中…</div>

    <!-- 404 / 错误 -->
    <div v-else-if="error || !article" class="text-center py-16">
      <img src="/images/svg/404.svg" alt="404" class="mx-auto my-4 object-contain">
      <p class="text-accent text-2xl font-bold mt-4">未找到文章</p>
      <NuxtLink to="/learn" class="inline-block bg-accent hover:opacity-80 px-8 py-2 mt-8 rounded-xl text-accent-on text-xl font-bold transition">返回随笔</NuxtLink>
    </div>

    <!-- 文章正文 -->
    <article v-else>
      <h1 class="text-3xl md:text-4xl font-bold text-accent mb-4">{{ article.title }}</h1>
      <div class="flex flex-wrap items-center gap-3 text-sm text-ink-muted mb-8 pb-6 border-b border-accent/15">
        <span>{{ formatDate(article.created_at) }}</span>
        <span v-if="article.category" class="px-2 py-0.5 rounded-full bg-accent-soft text-accent-deep text-xs">{{ article.category }}</span>
        <div v-if="article.tags && article.tags.length" class="flex flex-wrap gap-1.5">
          <span v-for="t in article.tags" :key="t" class="text-xs text-ink-muted">#{{ t }}</span>
        </div>
      </div>
      <!-- 正文 + 标题索引：同级 flex 文档流，小屏隐藏索引 -->
      <div class="flex items-start gap-8">
        <div class="min-w-0 flex-1">
          <markdownRenderer v-if="parsed" :value="parsed" />
        </div>

        <aside
          v-if="toc.length"
          class="hidden xl:block sticky top-28 w-44 shrink-0 max-h-[calc(100vh-8rem)] overflow-y-auto border-l border-accent-bright/40 pl-4"
          aria-label="文章目录"
        >
          <p class="mb-3 text-sm font-bold tracking-[0.15em] text-accent-ink">目录</p>
          <nav>
            <ul>
              <TocNode
                v-for="node in tocTree"
                :key="node.id"
                :item="node"
                :active-id="activeId"
                @select="scrollToHeading"
              />
            </ul>
          </nav>
        </aside>
      </div>
    </article>
  </div>
</template>

<script setup lang="ts">
import { parseMarkdown } from '@nuxtjs/mdc/runtime'

const route = useRoute()
const slug = computed(() => route.params.slug as string)
const { data: article, pending, error } = useArticle(slug)

// 把 API 返回的 Markdown 正文解析为 AST，经 markdownRenderer(MDCRenderer) 渲染，复用 Prose*.vue 样式
const parsed = ref<any>(null)
watch(article, async (a) => {
  if (!a) {
    parsed.value = null
    return
  }
  try {
    parsed.value = await parseMarkdown(a.content)
  } catch (e) {
    console.error('[learn/[slug]] markdown 解析失败:', e)
    parsed.value = null
  }
}, { immediate: true })

// ---- 标题索引（从 AST 中收集 h1-h6，利用 MDC 生成的 heading id 锚点） ----
interface TocItem {
  id: string
  text: string
  depth: number
}

interface TocTreeItem extends TocItem {
  children: TocTreeItem[]
}

function flattenText(node: any): string {
  if (!node) return ''
  if (node.type === 'text') return node.value || ''
  if (Array.isArray(node.children)) return node.children.map(flattenText).join('')
  return ''
}

const toc = computed<TocItem[]>(() => {
  const items: TocItem[] = []
  const walk = (node: any) => {
    if (!node) return
    if (node.type === 'element' && /^h[1-6]$/.test(node.tag || '')) {
      const id = node.props?.id
      const text = flattenText(node).trim()
      if (id && text) items.push({ id: String(id), text, depth: Number(node.tag[1]) })
    }
    if (Array.isArray(node.children)) node.children.forEach(walk)
  }
  walk(parsed.value?.body)
  return items
})

// 将扁平标题按层级组成树，供递归组件渲染缩进与引导线
const tocTree = computed<TocTreeItem[]>(() => {
  const roots: TocTreeItem[] = []
  const stack: TocTreeItem[] = []
  for (const item of toc.value) {
    const node: TocTreeItem = { ...item, children: [] }
    while (stack.length && stack[stack.length - 1].depth >= node.depth) stack.pop()
    if (stack.length) stack[stack.length - 1].children.push(node)
    else roots.push(node)
    stack.push(node)
  }
  return roots
})

// 滚动监听：当前视口上方最近的标题高亮
const activeId = ref('')
let scrollTicking = false

function updateActiveHeading() {
  if (!import.meta.client) return
  const headings = toc.value
    .map((item) => document.getElementById(item.id))
    .filter((el): el is HTMLElement => !!el)
  if (!headings.length) {
    activeId.value = ''
    return
  }
  const offset = 128
  let current = headings[0].id
  for (const el of headings) {
    if (el.getBoundingClientRect().top <= offset) current = el.id
    else break
  }
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
    current = headings[headings.length - 1].id
  }
  activeId.value = current
}

function onWindowScroll() {
  if (scrollTicking) return
  scrollTicking = true
  requestAnimationFrame(() => {
    updateActiveHeading()
    scrollTicking = false
  })
}

onMounted(() => {
  window.addEventListener('scroll', onWindowScroll, { passive: true })
  window.addEventListener('resize', onWindowScroll)
  updateActiveHeading()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onWindowScroll)
  window.removeEventListener('resize', onWindowScroll)
})

// AST 更新并渲染完成后重新计算当前标题
watch(toc, async () => {
  await nextTick()
  updateActiveHeading()
})

function scrollToHeading(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  activeId.value = id
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
  history.replaceState(null, '', `#${id}`)
}

</script>

<style scoped>
/* 标题锚点跳转时留出上方呼吸空间 */
:deep(h1),
:deep(h2),
:deep(h3),
:deep(h4),
:deep(h5),
:deep(h6) {
  scroll-margin-top: 2rem;
}
</style>
