<template>
  <div class="document-manager">
    <div class="document-header">
      <a-upload
        v-model:file-list="fileList"
        :before-upload="beforeUpload"
        :remove="handleRemove"
        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
        multiple
      >
        <a-button type="primary">
          <UploadOutlined />
          Tải lên tài liệu
        </a-button>
      </a-upload>
    </div>

    <a-list
      :data-source="documents"
      :loading="loading"
      item-layout="vertical"
    >
      <template #renderItem="{ item }">
        <a-list-item>
          <a-list-item-meta>
            <template #title>
              <div class="document-title">
                <FileOutlined />
                {{ item.name }}
                <a-tag :color="getFileTypeColor(item.type)" size="small">
                  {{ getFileTypeText(item.type) }}
                </a-tag>
              </div>
            </template>
            <template #description>
              <div class="document-meta">
                <span>Kích thước: {{ formatFileSize(item.size) }}</span>
                <span>Tải lên: {{ formatDateTime(item.uploadedAt) }}</span>
                <span>Bởi: {{ item.uploadedBy }}</span>
              </div>
            </template>
          </a-list-item-meta>
          <template #actions>
            <a @click="previewDocument(item)">Xem</a>
            <a @click="downloadDocument(item)">Tải xuống</a>
            <a @click="deleteDocument(item.id)">Xóa</a>
          </template>
        </a-list-item>
      </template>
    </a-list>

    <!-- Document Preview Modal -->
    <DocumentPreviewModal
      v-model:visible="showPreviewModal"
      :document="selectedDocument"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Modal, message } from 'ant-design-vue'
import { UploadOutlined, FileOutlined } from '@ant-design/icons-vue'
import { useDateFormat } from '../composables/useDateFormat'
import { useStatusHelpers } from '../composables/useStatusHelpers'
// Modal components will be imported dynamically

interface Props {
  candidateId: string
}

const props = defineProps<Props>()
const { formatDateTime, formatFileSize } = useDateFormat()
const { getFileTypeColor, getFileTypeText } = useStatusHelpers()

const loading = ref(false)
const showPreviewModal = ref(false)
const selectedDocument = ref(null)
const fileList = ref([])

// Mock data
const documents = ref([
  {
    id: '1',
    name: 'CV - Nguyễn Văn A.pdf',
    type: 'application/pdf',
    size: 1024000,
    url: '/documents/cv-nguyen-van-a.pdf',
    uploadedAt: new Date('2024-01-15T10:00:00'),
    uploadedBy: 'candidate'
  },
  {
    id: '2',
    name: 'Cover Letter.pdf',
    type: 'application/pdf',
    size: 512000,
    url: '/documents/cover-letter.pdf',
    uploadedAt: new Date('2024-01-15T10:05:00'),
    uploadedBy: 'candidate'
  },
  {
    id: '3',
    name: 'Portfolio.jpg',
    type: 'image/jpeg',
    size: 2048000,
    url: '/documents/portfolio.jpg',
    uploadedAt: new Date('2024-01-16T14:30:00'),
    uploadedBy: 'candidate'
  }
])

// File type and formatting functions are now imported from composables

const beforeUpload = (file: any) => {
  const isValidType = file.type === 'application/pdf' ||
                     file.type.includes('image/') ||
                     file.type.includes('document/')

  if (!isValidType) {
    message.error('Chỉ hỗ trợ file PDF, hình ảnh và tài liệu!')
    return false
  }

  const isLt10M = file.size / 1024 / 1024 < 10
  if (!isLt10M) {
    message.error('File phải nhỏ hơn 10MB!')
    return false
  }

  return false // Prevent auto upload
}

const handleRemove = (file: any) => {
  const index = fileList.value.indexOf(file)
  const newFileList = fileList.value.slice()
  newFileList.splice(index, 1)
  fileList.value = newFileList
}

const previewDocument = (document: any) => {
  selectedDocument.value = document
  showPreviewModal.value = true
}

const downloadDocument = (document: any) => {
  message.info('Tải xuống tài liệu: ' + document.name)
}

const deleteDocument = (documentId: string) => {
  Modal.confirm({
    title: 'Xác nhận xóa',
    content: 'Bạn có chắc chắn muốn xóa tài liệu này?',
    okType: 'danger',
    onOk: () => {
      message.success('Tài liệu đã được xóa!')
    }
  })
}
</script>

<style scoped>
.document-manager {
  padding: 0;
}

.document-header {
  margin-bottom: 16px;
  display: flex;
  justify-content: flex-end;
}

.document-title {
  display: flex;
  align-items: center;
  gap: 8px;
}

.document-meta {
  display: flex;
  gap: 16px;
  color: #8c8c8c;
  font-size: 12px;
}
</style>
