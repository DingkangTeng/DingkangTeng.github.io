<script setup lang="ts">
/**
 * 一条资格证书、奖项或学术服务。card 为 true 时显示成卡片（获奖情况两列排列），否则是一行（图标在左）。
 * 时间：有 when 就显示 when（如学术服务的年份），否则显示 date（到月）。
 */
const props = defineProps<{
  item: Honor
  icon: string
  card?: boolean
}>()

const { lt, language } = useLocalized()
const resolveLink = useResolveLink()
const assetUrl = useAssetUrl()

const when = computed(() => props.item.when ?? formatDate(props.item.date, language.value, 'month'))
</script>

<template>
  <li :class="card ? 'flex flex-col rounded-lg border border-default bg-default p-5' : 'flex gap-4'">
    <div :class="card ? 'mb-4 flex items-start justify-between gap-3' : 'shrink-0'">
      <LogoTile
        :src="assetUrl(item.logo ?? undefined)"
        :alt="lt(item.issuer) || lt(item.title)"
        :icon="icon"
        size="sm"
      />
      <span
        v-if="card"
        class="text-sm text-muted"
      >{{ when }}</span>
    </div>

    <div class="min-w-0 flex-1">
      <div class="flex flex-wrap items-baseline justify-between gap-x-4">
        <ULink
          v-if="item.url"
          v-bind="resolveLink(item.url)"
          class="font-semibold text-highlighted hover:text-primary"
        >
          {{ lt(item.title) }}
        </ULink>
        <span
          v-else
          class="font-semibold text-highlighted"
        >{{ lt(item.title) }}</span>
        <span
          v-if="!card"
          class="text-sm text-muted"
        >{{ when }}</span>
      </div>
      <p
        v-if="lt(item.issuer)"
        class="mt-0.5 text-sm text-toned"
      >
        <ULink
          v-if="item.issuerUrl"
          v-bind="resolveLink(item.issuerUrl)"
          class="inline-flex items-center gap-1 hover:text-primary"
        >
          {{ lt(item.issuer) }}
          <UIcon
            name="i-lucide-external-link"
            class="size-3.5 shrink-0"
          />
        </ULink>
        <template v-else>
          {{ lt(item.issuer) }}
        </template>
      </p>
      <LocalizedMarkdown
        :value="item.summary"
        class="mt-2 text-sm text-muted"
      />
    </div>
  </li>
</template>
