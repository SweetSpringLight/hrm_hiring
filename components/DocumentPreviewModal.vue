<template>
  <a-modal
    v-model:open="visible"
    title="Xem trước tài liệu"
    width="800px"
    :footer="null"
  >
    <div class="document-preview">
      <div v-if="document" class="document-info">
        <div class="document-header">
          <h3>{{ document.name }}</h3>
          <div class="document-meta">
            <span>Kích thước: {{ formatFileSize(document.size) }}</span>
            <span>Tải lên: {{ formatDate(document.uploadedAt) }}</span>
          </div>
        </div>

        <div class="document-content">
          <div v-if="isPdf" class="pdf-preview">
            <iframe
              :src="document.url"
              width="100%"
              height="500px"
              frameborder="0"
            ></iframe>
          </div>

          <div v-else-if="isImage" class="image-preview">
            <img
              :src="document.url"
              :alt="document.name"
              style="max-width: 100%; height: auto;"
            />
          </div>

          <div v-else class="unsupported-preview">
            <a-result
              status="info"
              title="Không thể xem trước"
              sub-title="Loại file này không hỗ trợ xem trước"
            >
              <template #extra>
                <a-button type="primary" @click="downloadDocument">
                  Tải xuống
                </a-button>
              </template>
            </a-result>
          </div>
        </div>
      </div>
    </div>
  </a-modal>
</template>

<script setup lang="ts">
interface Props {
  visible: boolean
  document?: any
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

const isPdf = computed(() => {
  return props.document?.type?.includes('pdf')
})

const isImage = computed(() => {
  return props.document?.type?.includes('image')
})

const formatFileSize = (bytes: number) => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

const formatDate = (date: Date) => {
  return new Date(date).toLocaleString('vi-VN')
}

const downloadDocument = () => {
  if (props.document) {
    const link = document.createElement('a')
    link.href = props.document.url
    link.download = props.document.name
    link.click()
  }
}
</script>

<style scoped>
.document-preview {
  padding: 16px 0;
}

.document-header {
  margin-bottom: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid #f0f0f0;
}

.document-header h3 {
  margin-bottom: 8px;
  color: #262626;
}

.document-meta {
  display: flex;
  gap: 16px;
  color: #8c8c8c;
  font-size: 14px;
}

.document-content {
  min-height: 400px;
}

.pdf-preview,
.image-preview {
  text-align: center;
}

.unsupported-preview {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
}
</style>
