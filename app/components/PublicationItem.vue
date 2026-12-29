<script setup lang="ts">
const props = defineProps<{
  publication: PublicationEntry
  /** 被引情况，没有或为 0 次时不显示 */
  cited?: CitedBy
  /** 标题不加链接：已经在它所属的项目页里时用 */
  plainTitle?: boolean
}>()

const { t } = useI18n()
const { lt } = useLocalized()
const localePath = useLocalePath()

/** 期刊名之后的部分：卷期页码 · 年份 */
const venueSuffix = computed(() => {
  const details = props.publication.details ? `, ${props.publication.details}` : ''
  return `${details} · ${getYear(props.publication.date)}`
})
</script>

<template>
  <article class="flex flex-col gap-1.5">
    <!-- 状态、类型标记放在标题前面，同一行 -->
    <p class="leading-7">
      <PublicationBadges
        :type="publication.type"
        :status="publication.status"
      />
      <span
        v-if="plainTitle"
        class="font-semibold text-highlighted"
      >{{ lt(publication.title) }}</span>
      <ULink
        v-else
        :to="localePath(publication.path)"
        class="font-semibold text-highlighted hover:text-primary"
      >
        {{ lt(publication.title) }}
      </ULink>
    </p>

    <p class="text-sm text-muted">
      <AuthorList :authors="publication.authors" />
    </p>

    <p class="text-sm text-muted">
      <em>{{ lt(publication.venue) }}</em>{{ venueSuffix }}<template v-if="cited?.count">
        · <ULink
          :to="cited.url"
          target="_blank"
          class="font-medium text-toned underline underline-offset-2 hover:text-primary"
        >{{ t('publications.citations.citedBy', { n: cited.count }) }}</ULink>
      </template>
    </p>

    <div
      v-if="publication.links?.length || lt(publication.doi)"
      class="mt-1 flex flex-wrap items-center gap-1.5"
    >
      <ResourceLinks
        :links="publication.links"
        :doi="lt(publication.doi)"
      />
    </div>
  </article>
</template>
