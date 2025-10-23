<template>
  <a-modal
    v-model:open="visible"
    title="Xem trước email"
    width="700px"
    :footer="null"
  >
    <div class="email-preview">
      <div class="email-header">
        <div class="email-subject">
          <strong>Tiêu đề:</strong> {{ email?.subject }}
        </div>
        <div class="email-meta">
          <span><strong>Gửi đến:</strong> {{ email?.recipient || 'nguyenvana@email.com' }}</span>
          <span v-if="email?.sentAt"><strong>Gửi lúc:</strong> {{ formatDate(email.sentAt) }}</span>
        </div>
      </div>

      <div class="email-content">
        <div v-if="email?.content" class="content-text">
          {{ email.content }}
        </div>
        <div v-else-if="email?.body" class="content-html" v-html="email.body">
        </div>
      </div>
    </div>
  </a-modal>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  visible: boolean
  email?: any
}

interface Emits {
  (e: 'update:visible', value: boolean): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const visible = computed({
  get: () => props.visible,
  set: (value) => emit('update:visible', value)
})

const formatDate = (date: Date) => {
  return new Date(date).toLocaleString('vi-VN')
}
</script>

<style scoped>
.email-preview {
  padding: 16px 0;
}

.email-header {
  border-bottom: 1px solid #f0f0f0;
  padding-bottom: 16px;
  margin-bottom: 16px;
}

.email-subject {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 8px;
  color: #262626;
}

.email-meta {
  display: flex;
  gap: 16px;
  color: #8c8c8c;
  font-size: 14px;
}

.email-content {
  line-height: 1.6;
  color: #595959;
}

.content-text {
  white-space: pre-wrap;
}

.content-html {
  /* Styles for HTML content */
  line-height: 1.6;
}
</style>
