<script setup lang="ts">
/** 成果页的引用统计（总被引次数、h 指数、i10 指数）：桌面在右侧栏，手机上在列表前面 */
const props = defineProps<{
  /** 查询失败时为空，数字位置显示"—" */
  citations?: Citations | null
}>()

const { t } = useI18n()
const { language } = useLocalized()
const { data: profile } = await useProfile()

/** 三个数都由每篇论文的被引次数算出，只统计本站列出、有 DOI 的成果 */
const stats = computed(() => {
  if (!props.citations) {
    return undefined
  }
  const counts = Object.values(props.citations.works).map(work => work.count).sort((a, b) => b - a)
  return {
    total: counts.reduce((sum, count) => sum + count, 0),
    /** 有 h 篇论文各被引至少 h 次 */
    h: counts.filter((count, index) => count > index).length,
    /** 被引至少 10 次的论文数 */
    i10: counts.filter(count => count >= 10).length
  }
})

/** 谷歌学术主页取自 content/profile.yml 的 social，没有就不显示按钮 */
const scholar = computed(() => profile.value?.social?.find(link => link.url.includes('scholar.google.')))
</script>

<template>
  <aside
    :aria-label="t('publications.citations.title')"
    class="flex flex-wrap items-center gap-x-6 gap-y-3 rounded-lg border border-default p-4 lg:flex-col lg:items-start"
  >
    <!-- 桌面：总数单独一行，两个指数并排在下面；手机：三个数排成一行 -->
    <dl class="grid w-full grid-cols-3 gap-x-4 gap-y-3 lg:grid-cols-2">
      <div class="lg:col-span-2">
        <dt class="text-sm text-muted">
          {{ t('publications.citations.title') }}
        </dt>
        <dd class="text-2xl font-bold text-highlighted lg:text-4xl">
          {{ stats?.total ?? '—' }}
        </dd>
      </div>
      <div>
        <dt class="text-sm text-muted">
          {{ t('publications.citations.hIndex') }}
        </dt>
        <dd class="text-2xl font-bold text-highlighted lg:text-xl">
          {{ stats?.h ?? '—' }}
        </dd>
      </div>
      <div>
        <dt class="text-sm text-muted">
          {{ t('publications.citations.i10Index') }}
        </dt>
        <dd class="text-2xl font-bold text-highlighted lg:text-xl">
          {{ stats?.i10 ?? '—' }}
        </dd>
      </div>
    </dl>

    <p class="text-xs leading-5 text-muted">
      <i18n-t
        keypath="publications.citations.source"
        scope="global"
      >
        <template #source>
          <ULink
            to="https://openalex.org"
            target="_blank"
            class="underline underline-offset-2 hover:text-primary"
          >OpenAlex</ULink>
        </template>
      </i18n-t>
      <span
        v-if="citations"
        class="block"
      >{{ t('publications.citations.updated', { date: formatDate(citations.updated, language) }) }}</span>
    </p>

    <UButton
      v-if="scholar"
      :to="scholar.url"
      :label="scholar.label"
      :icon="scholar.icon"
      target="_blank"
      size="xs"
      color="neutral"
      variant="outline"
    />
  </aside>
</template>
