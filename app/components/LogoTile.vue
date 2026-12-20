<script setup lang="ts">
/**
 * 统一大小的 logo 框：白底圆角方框，logo 按比例缩放放在中间（不裁切），
 * 深色模式下也保持白底，保证各家 logo 看起来一样大、一样整齐。没有 logo 时显示图标。
 */
const props = withDefaults(defineProps<{
  src?: string
  alt?: string
  /** 没有 logo 时显示的图标 */
  icon?: string
  /** md：经历时间线用（48px）；sm：资格证书、奖项用（40px） */
  size?: 'md' | 'sm'
}>(), {
  src: undefined,
  alt: '',
  icon: 'i-lucide-building-2',
  size: 'md'
})

const sizes = {
  md: { box: 'size-12', logo: 'p-1.5', icon: 'size-6' },
  sm: { box: 'size-10', logo: 'p-1', icon: 'size-5' }
}
const ui = computed(() => sizes[props.size])
</script>

<template>
  <div
    v-if="src"
    class="flex shrink-0 items-center justify-center rounded-lg border border-default bg-white"
    :class="[ui.box, ui.logo]"
  >
    <img
      :src="src"
      :alt="alt"
      loading="lazy"
      class="max-h-full max-w-full object-contain"
    >
  </div>
  <div
    v-else
    class="flex shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"
    :class="ui.box"
  >
    <UIcon
      :name="icon"
      :class="ui.icon"
    />
  </div>
</template>
