<template>
  <div class="email-management">
    <div class="email-header">
        <a-radio-group v-model:value="activeTab" style="margin:  0 16px">
            <a-radio-button value="sent">Đã gửi</a-radio-button>
            <a-radio-button value="templates">Mẫu email</a-radio-button>
            <a-radio-button value="history">Lịch sử</a-radio-button>
        </a-radio-group>
      <a-button type="primary" @click="showComposeModal = true">
        <MailOutlined />
        Soạn email mới
      </a-button>
    </div>

    <a-tabs v-model:activeKey="activeTab" class="email-tabs">
      <!-- Sent Emails -->
      <a-tab-pane key="sent" tab="Đã gửi">
        <a-list
          :data-source="sentEmails"
          :loading="loading"
          item-layout="vertical"
        >
          <template #renderItem="{ item }">
            <a-list-item>
              <a-list-item-meta>
                <template #title>
                  <div class="email-subject">
                    {{ item.subject }}
                    <a-tag :color="getStatusColor(item.status)" size="small">
                      {{ getStatusText(item.status) }}
                    </a-tag>
                  </div>
                </template>
                <template #description>
                  <div class="email-meta">
                    <span>Đến: {{ item.recipient }}</span>
                    <span>Gửi lúc: {{ formatDateTime(item.sentAt) }}</span>
                  </div>
                </template>
              </a-list-item-meta>
              <div class="email-content">
                {{ item.content }}
              </div>
              <template #actions>
                <a @click="viewEmail(item)">Xem</a>
                <a @click="resendEmail(item)">Gửi lại</a>
                <a @click="deleteEmail(item.id)">Xóa</a>
              </template>
            </a-list-item>
          </template>
        </a-list>
      </a-tab-pane>

      <!-- Email Templates -->
      <a-tab-pane key="templates" tab="Mẫu email">
        <a-list
          :data-source="emailTemplates"
          :loading="loading"
          item-layout="vertical"
        >
          <template #renderItem="{ item }">
            <a-list-item>
              <a-list-item-meta>
                <template #title>
                  <div class="template-title">
                    {{ item.name }}
                    <a-tag v-if="item.isActive" color="green" size="small">
                      Đang sử dụng
                    </a-tag>
                  </div>
                </template>
                <template #description>
                  {{ item.description }}
                </template>
              </a-list-item-meta>
              <div class="template-preview">
                <strong>Tiêu đề:</strong> {{ item.subject }}
                <br>
                <strong>Nội dung:</strong> {{ item.body.substring(0, 100) }}...
              </div>
              <template #actions>
                <a @click="useTemplate(item)">Sử dụng</a>
                <a @click="previewTemplate(item)">Xem trước</a>
                <a @click="editTemplate(item)">Chỉnh sửa</a>
              </template>
            </a-list-item>
          </template>
        </a-list>
      </a-tab-pane>

      <!-- Email History -->
      <a-tab-pane key="history" tab="Lịch sử">
        <a-timeline>
          <a-timeline-item
            v-for="event in emailHistory"
            :key="event.id"
            :color="event.color"
          >
            <div class="history-item">
              <div class="history-title">{{ event.title }}</div>
              <div class="history-description">{{ event.description }}</div>
              <div class="history-time">{{ formatDate(event.date) }}</div>
            </div>
          </a-timeline-item>
        </a-timeline>
      </a-tab-pane>
    </a-tabs>

    <!-- Compose Email Modal -->
    <EmailComposeModal
      v-model:visible="showComposeModal"
      :candidate-id="candidateId"
      :template="selectedTemplate"
      @success="handleEmailSent"
    />

    <!-- Email Preview Modal -->
    <EmailPreviewModal
      v-model:visible="showPreviewModal"
      :email="selectedEmail"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Modal, message } from 'ant-design-vue'
import { MailOutlined } from '@ant-design/icons-vue'
import { useDateFormat } from '../composables/useDateFormat'
import { useStatusHelpers } from '../composables/useStatusHelpers'
// Modal components will be imported dynamically

interface Props {
  candidateId: string
}

const props = defineProps<Props>()
const { formatDateTime, formatDate } = useDateFormat()
const { getStatusColor, getStatusText } = useStatusHelpers()

const activeTab = ref('sent')
const loading = ref(false)
const showComposeModal = ref(false)
const showPreviewModal = ref(false)
const selectedTemplate = ref(null)
const selectedEmail = ref(null)

// Mock data
const sentEmails = ref([
  {
    id: '1',
    subject: 'Mời phỏng vấn - Frontend Developer',
    recipient: 'nguyenvana@email.com',
    content: 'Chào bạn, chúng tôi rất ấn tượng với hồ sơ của bạn...',
    status: 'sent',
    sentAt: new Date('2024-01-20T10:00:00')
  },
  {
    id: '2',
    subject: 'Xác nhận ứng tuyển',
    recipient: 'nguyenvana@email.com',
    content: 'Cảm ơn bạn đã quan tâm đến vị trí Frontend Developer...',
    status: 'delivered',
    sentAt: new Date('2024-01-15T09:30:00')
  }
])

const emailTemplates = ref([
  {
    id: '1',
    name: 'Mời phỏng vấn',
    description: 'Template mời ứng viên tham gia phỏng vấn',
    subject: 'Mời phỏng vấn - {{position}}',
    body: 'Chào {{candidate_name}}, chúng tôi rất ấn tượng với hồ sơ của bạn...',
    isActive: true
  },
  {
    id: '2',
    name: 'Xác nhận ứng tuyển',
    description: 'Template xác nhận đã nhận được đơn ứng tuyển',
    subject: 'Xác nhận ứng tuyển - {{position}}',
    body: 'Cảm ơn bạn đã quan tâm đến vị trí {{position}} tại công ty chúng tôi...',
    isActive: true
  }
])

const emailHistory = ref([
  {
    id: '1',
    title: 'Email mời phỏng vấn đã gửi',
    description: 'Đã gửi email mời phỏng vấn cho vị trí Frontend Developer',
    date: new Date('2024-01-20T10:00:00'),
    color: 'blue'
  },
  {
    id: '2',
    title: 'Email xác nhận đã gửi',
    description: 'Đã gửi email xác nhận nhận đơn ứng tuyển',
    date: new Date('2024-01-15T09:30:00'),
    color: 'green'
  }
])

// Status and formatting functions are now imported from composables

const viewEmail = (email: any) => {
  selectedEmail.value = email
  showPreviewModal.value = true
}

const resendEmail = (email: any) => {
  Modal.confirm({
    title: 'Xác nhận gửi lại',
    content: 'Bạn có chắc chắn muốn gửi lại email này?',
    onOk: () => {
      message.success('Email đã được gửi lại!')
    }
  })
}

const deleteEmail = (emailId: string) => {
  Modal.confirm({
    title: 'Xác nhận xóa',
    content: 'Bạn có chắc chắn muốn xóa email này?',
    okType: 'danger',
    onOk: () => {
      message.success('Email đã được xóa!')
    }
  })
}

const useTemplate = (template: any) => {
  selectedTemplate.value = template
  showComposeModal.value = true
}

const previewTemplate = (template: any) => {
  selectedEmail.value = template
  showPreviewModal.value = true
}

const editTemplate = (template: any) => {
  message.info('Chức năng chỉnh sửa template đang được phát triển')
}

const handleEmailSent = () => {
  showComposeModal.value = false
  selectedTemplate.value = null
  message.success('Email đã được gửi thành công!')
}
</script>

<style scoped>
.email-management {
  padding: 0;
}
.email-tabs :deep(.ant-tabs-nav) {
    display: none;
}
.email-header {
  display: flex;
  justify-content: space-between;
}
.email-subject {
  display: flex;
  align-items: center;
  gap: 8px;
}

.email-meta {
  display: flex;
  gap: 16px;
  color: #8c8c8c;
  font-size: 12px;
}

.email-content {
  color: #595959;
  margin: 8px 0;
  line-height: 1.6;
}

.template-title {
  display: flex;
  align-items: center;
  gap: 8px;
}

.template-preview {
  color: #595959;
  margin: 8px 0;
  line-height: 1.6;
}

.history-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.history-title {
  font-weight: 500;
  color: #262626;
}

.history-description {
  color: #595959;
  font-size: 14px;
}

.history-time {
  color: #8c8c8c;
  font-size: 12px;
}
</style>
