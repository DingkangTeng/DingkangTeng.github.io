<script setup lang="ts">
/**
 * 一组资格证书、奖项或学术服务。card 为 true 时两列卡片，否则一行一条。
 * 设置了 rows 时折叠：先显示 rows 行，其余放在"显示全部"下面；
 * 收起的内容仍在页面里（unmount-on-hide=false），搜索引擎可以读到。
 */
const props = defineProps<{
  items: Honor[]
  icon: string
  card?: boolean
  /** 折叠时显示几行（卡片一行两条）；不写就全部显示 */
  rows?: number
}>()

const { t } = useI18n()
const open = ref(false)

const limit = computed(() => (props.rows ? props.rows * (props.card ? 2 : 1) : props.items.length))
const visible = computed(() => props.items.slice(0, limit.value))
const more = computed(() => props.items.slice(limit.value))
</script>

<template>
  <div>
    <ul :class="card ? 'grid gap-4 sm:grid-cols-2' : 'flex flex-col gap-6'">
      <HonorItem
        v-for="(item, index) in visible"
        :key="index"
        :item="item"
        :icon="icon"
        :card="card"
      />
    </ul>

    <template v-if="more.length">
      <UCollapsible
        v-model:open="open"
        :unmount-on-hide="false"
      >
        <template #content>
          <ul :class="card ? 'grid gap-4 pt-4 sm:grid-cols-2' : 'flex flex-col gap-6 pt-6'">
            <HonorItem
              v-for="(item, index) in more"
              :key="index"
              :item="item"
              :icon="icon"
              :card="card"
            />
          </ul>
        </template>
      </UCollapsible>
      <UButton
        :label="open ? t('experience.showLess') : t('experience.showAll', { count: items.length })"
        trailing-icon="i-lucide-chevron-down"
        color="neutral"
        variant="outline"
        size="sm"
        class="group mt-4"
        :aria-expanded="open"
        :data-state="open ? 'open' : 'closed'"
        :ui="{ trailingIcon: 'transition-transform duration-200 group-data-[state=open]:rotate-180' }"
        @click="open = !open"
      />
    </template>
  </div>
</template>
