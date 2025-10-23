<template>
  <a-modal
    :open="visible"
    title="Chi tiết phỏng vấn"
    width="800px"
    :footer="null"
    @update:open="emit('update:visible', $event)"
  >
    <div v-if="loading" class="loading-container">
      <a-spin size="large" />
    </div>

    <div v-else-if="interview" class="interview-details">
      <!-- Interview Header -->
      <div class="interview-header">
        <div class="candidate-info">
          <a-avatar :size="64" :src="interview.candidateAvatar">
            {{ interview.candidateName.charAt(0) }}
          </a-avatar>
          <div class="candidate-details">
            <h3>{{ interview.candidateName }}</h3>
            <p>{{ interview.position }}</p>
            <a-tag :color="getStatusColor(interview.status)">
              {{ getStatusText(interview.status) }}
            </a-tag>
          </div>
        </div>
        <div class="interview-actions">
          <a-space>
            <a-button @click="editInterview">
              <EditOutlined />
              Chỉnh sửa
            </a-button>
            <a-button @click="rescheduleInterview">
              <ClockCircleOutlined />
              Dời lịch
            </a-button>
            <a-button danger @click="cancelInterview">
              <CloseOutlined />
              Hủy
            </a-button>
          </a-space>
        </div>
      </div>

      <a-divider />

      <!-- Interview Information -->
      <a-row :gutter="[24, 24]">
        <a-col :span="12">
          <a-card title="Thông tin phỏng vấn" size="small">
            <div class="info-item">
              <span class="label">Loại phỏng vấn:</span>
              <span class="value">{{ getInterviewTypeText(interview.type) }}</span>
            </div>
            <div class="info-item">
              <span class="label">Ngày giờ:</span>
              <span class="value">{{ formatDateTime(interview.scheduledDate, interview.scheduledTime) }}</span>
            </div>
            <div class="info-item">
              <span class="label">Thời lượng:</span>
              <span class="value">{{ interview.duration }} phút</span>
            </div>
            <div class="info-item">
              <span class="label">Phòng họp:</span>
              <span class="value">{{ interview.meetingRoom }}</span>
            </div>
          </a-card>
        </a-col>

        <a-col :span="12">
          <a-card title="Người phỏng vấn" size="small">
            <div class="interviewers-list">
              <div
                v-for="interviewer in interview.interviewers"
                :key="interviewer.id"
                class="interviewer-item"
              >
                <a-avatar :size="32" :src="interviewer.avatar">
                  {{ interviewer.name.charAt(0) }}
                </a-avatar>
                <div class="interviewer-info">
                  <div class="interviewer-name">{{ interviewer.name }}</div>
                  <div class="interviewer-role">{{ interviewer.role }}</div>
                </div>
              </div>
            </div>
          </a-card>
        </a-col>
      </a-row>

      <!-- Notes and Feedback -->
      <a-row :gutter="[24, 24]" class="mt-4">
        <a-col :span="12">
          <a-card title="Ghi chú" size="small">
            <p v-if="interview.notes">{{ interview.notes }}</p>
            <p v-else class="text-muted">Không có ghi chú</p>
          </a-card>
        </a-col>

        <a-col :span="12">
          <a-card title="Đánh giá" size="small">
            <div v-if="interview.feedback">
              <div class="feedback-item">
                <span class="label">Điểm tổng:</span>
                <a-rate :value="interview.feedback.overallScore" disabled />
              </div>
              <div class="feedback-item">
                <span class="label">Nhận xét:</span>
                <p>{{ interview.feedback.comments }}</p>
              </div>
            </div>
            <div v-else class="text-muted">
              Chưa có đánh giá
            </div>
          </a-card>
        </a-col>
      </a-row>

      <!-- Meeting Links -->
      <a-card v-if="interview.meetingLinks" title="Liên kết cuộc họp" size="small" class="mt-4">
        <div class="meeting-links">
          <div class="link-item">
            <span class="label">Zoom:</span>
            <a :href="interview.meetingLinks.zoom" target="_blank">
              {{ interview.meetingLinks.zoom }}
            </a>
          </div>
          <div class="link-item">
            <span class="label">Teams:</span>
            <a :href="interview.meetingLinks.teams" target="_blank">
              {{ interview.meetingLinks.teams }}
            </a>
          </div>
        </div>
      </a-card>
    </div>
  </a-modal>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { Modal } from 'ant-design-vue'
import {
  EditOutlined,
  ClockCircleOutlined,
  CloseOutlined
} from '@ant-design/icons-vue'
import dayjs from 'dayjs'

interface Props {
  visible: boolean
  interviewId: string
}

interface Emits {
  (e: 'update:visible', value: boolean): void
  (e: 'success'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const loading = ref(false)
const interview = ref<any>(null)

// Mock interview data
const mockInterview = {
  id: '1',
  candidateName: 'Nguyễn Văn A',
  candidateAvatar: '',
  position: 'Frontend Developer',
  type: 'technical',
  status: 'scheduled',
  scheduledDate: '2024-01-15',
  scheduledTime: '14:00',
  duration: 60,
  meetingRoom: 'Phòng họp 1',
  interviewers: [
    { id: 1, name: 'John Doe', role: 'Tech Lead', avatar: '' },
    { id: 2, name: 'Jane Smith', role: 'Senior Developer', avatar: '' }
  ],
  notes: 'Phỏng vấn kỹ thuật về React và JavaScript',
  feedback: null,
  meetingLinks: {
    zoom: 'https://zoom.us/j/123456789',
    teams: 'https://teams.microsoft.com/l/meetup-join/...'
  }
}

const fetchInterview = async () => {
  loading.value = true
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    interview.value = mockInterview
  } catch (error) {
    console.error('Error fetching interview:', error)
  } finally {
    loading.value = false
  }
}

const getStatusColor = (status: string) => {
  const colors: Record<string, string> = {
    scheduled: 'blue',
    completed: 'green',
    cancelled: 'red',
    rescheduled: 'orange'
  }
  return colors[status] || 'default'
}

const getStatusText = (status: string) => {
  const texts: Record<string, string> = {
    scheduled: 'Đã lên lịch',
    completed: 'Hoàn thành',
    cancelled: 'Đã hủy',
    rescheduled: 'Đã dời lịch'
  }
  return texts[status] || status
}

const getInterviewTypeText = (type: string) => {
  const texts: Record<string, string> = {
    phone: 'Phone Interview',
    video: 'Video Interview',
    technical: 'Technical Interview',
    final: 'Final Interview'
  }
  return texts[type] || type
}

const formatDateTime = (date: string, time: string) => {
  return dayjs(`${date} ${time}`).format('DD/MM/YYYY HH:mm')
}

const editInterview = () => {
  // TODO: Implement edit functionality
  console.log('Edit interview')
}

const rescheduleInterview = () => {
  // TODO: Implement reschedule functionality
  console.log('Reschedule interview')
}

const cancelInterview = () => {
  Modal.confirm({
    title: 'Xác nhận hủy',
    content: 'Bạn có chắc chắn muốn hủy cuộc phỏng vấn này?',
    okText: 'Hủy',
    okType: 'danger',
    cancelText: 'Đóng',
    onOk: () => {
      // TODO: Implement cancel functionality
      console.log('Cancel interview')
      emit('success')
    }
  })
}

// Watch for visible changes to fetch data
watch(() => props.visible, (newVal) => {
  if (newVal && props.interviewId) {
    fetchInterview()
  }
})
</script>

<style scoped>
.loading-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
}

.interview-details {
  padding: 0;
}

.interview-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.candidate-info {
  display: flex;
  align-items: center;
  gap: 16px;
}

.candidate-details h3 {
  margin: 0 0 4px 0;
  font-size: 18px;
  font-weight: 600;
}

.candidate-details p {
  margin: 0 0 8px 0;
  color: #8c8c8c;
}

.interview-actions {
  display: flex;
  align-items: center;
}

.info-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
}

.info-item:last-child {
  margin-bottom: 0;
}

.label {
  font-weight: 500;
  color: #8c8c8c;
}

.value {
  color: #262626;
}

.interviewers-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.interviewer-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.interviewer-info {
  display: flex;
  flex-direction: column;
}

.interviewer-name {
  font-weight: 500;
  color: #262626;
}

.interviewer-role {
  font-size: 12px;
  color: #8c8c8c;
}

.feedback-item {
  margin-bottom: 12px;
}

.feedback-item:last-child {
  margin-bottom: 0;
}

.meeting-links {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.link-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.link-item a {
  color: #1890ff;
  text-decoration: none;
}

.link-item a:hover {
  text-decoration: underline;
}

.text-muted {
  color: #8c8c8c;
  font-style: italic;
}

/* Responsive */
@media (max-width: 768px) {
  .interview-header {
    flex-direction: column;
    gap: 16px;
    align-items: flex-start;
  }

  .interview-actions {
    width: 100%;
    justify-content: flex-start;
  }
}
</style>
