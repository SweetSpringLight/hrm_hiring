<template>
  <a-modal
    v-model:open="modalVisible"
    :title="title"
    :width="width"
    :confirm-loading="loading"
    :footer="footer"
    :body-style="bodyStyle"
    :style="modalStyle"
    v-bind="$attrs"
    @ok="handleOk"
    @cancel="handleCancel"
  >
    <template v-if="$slots.header" #title>
      <slot name="header" />
    </template>

    <slot />

    <template v-if="$slots.footer" #footer>
      <slot name="footer" />
    </template>
  </a-modal>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  visible: boolean
  title?: string
  width?: string | number
  loading?: boolean
  footer?: any
  bodyStyle?: any
  style?: any
}

const props = withDefaults(defineProps<Props>(), {
  title: '',
  width: '520px',
  loading: false,
  footer: null,
  bodyStyle: undefined,
  style: undefined
})

const emit = defineEmits<{
  'update:visible': [value: boolean]
  'ok': []
  'cancel': []
}>()

const modalVisible = computed({
  get: () => props.visible,
  set: (value) => emit('update:visible', value)
})

const modalStyle = computed(() => props.style)

const handleOk = () => {
  emit('ok')
}

const handleCancel = () => {
  emit('cancel')
}
</script>

<style scoped>
/* Base modal styles can be added here if needed */
</style>
