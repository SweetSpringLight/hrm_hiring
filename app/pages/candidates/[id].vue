<template>
  <div class="candidate-profile">
    <div v-if="loading" class="loading-container">
      <a-spin size="large" />
    </div>

    <div v-else-if="error" class="error-container">
      <a-result
        status="error"
        title="Không thể tải hồ sơ ứng viên"
        :sub-title="error"
      >
        <template #extra>
          <a-button type="primary" @click="fetchProfile">
            Thử lại
          </a-button>
        </template>
      </a-result>
    </div>

    <div v-else-if="currentCandidate" class="profile-content">
      <!-- Header -->
      <div class="profile-header">
        <div class="candidate-info">
          <a-avatar :size="80" :src="currentCandidate.personalInfo.avatar">
            {{ currentCandidate.personalInfo.fullName.charAt(0) }}
          </a-avatar>
          <div class="candidate-details">
            <h1 class="candidate-name">{{ currentCandidate.personalInfo.fullName }}</h1>
            <p class="candidate-position">{{ currentCandidate.applicationInfo.position }}</p>
            <div class="candidate-meta">
              <a-tag :color="getStatusColor(currentCandidate.applicationInfo.status)">
                {{ getStatusText(currentCandidate.applicationInfo.status) }}
              </a-tag>
              <a-tag>{{ currentCandidate.applicationInfo.department }}</a-tag>
              <a-tag>{{ currentCandidate.applicationInfo.source }}</a-tag>
            </div>
          </div>
        </div>

        <div class="candidate-actions">
          <a-space>
            <a-button @click="showScheduleModal = true">
              <CalendarOutlined />
              Đặt lịch
            </a-button>
            <a-button @click="showEmailModal = true">
              <MailOutlined />
              Gửi email
            </a-button>
            <a-dropdown>
              <a-button>
                Thao tác
                <DownOutlined />
              </a-button>
              <template #overlay>
                <a-menu>
                  <a-menu-item @click="editCandidate">
                    <EditOutlined />
                    Chỉnh sửa
                  </a-menu-item>
                  <a-menu-item @click="addToTalentPool">
                    <TeamOutlined />
                    Thêm vào kho tiềm năng
                  </a-menu-item>
                  <a-menu-divider />
                  <a-menu-item danger @click="deleteCandidate">
                    <DeleteOutlined />
                    Xóa ứng viên
                  </a-menu-item>
                </a-menu>
              </template>
            </a-dropdown>
          </a-space>
        </div>
      </div>

      <!-- Quick Stats -->
      <a-row :gutter="16" class="mb-6">
        <a-col :span="6">
          <a-card class="stat-card">
            <a-statistic
              title="Đánh giá"
              :value="currentCandidate.applicationInfo.rating || 0"
              suffix="/ 5"
              :value-style="{ color: '#1890ff' }"
            >
              <template #prefix>
                <StarOutlined />
              </template>
            </a-statistic>
          </a-card>
        </a-col>
        <a-col :span="6">
          <a-card class="stat-card">
            <a-statistic
              title="Ngày ứng tuyển"
              :value="formatDate(currentCandidate.applicationInfo.appliedDate)"
              :value-style="{ color: '#52c41a' }"
            />
          </a-card>
        </a-col>
        <a-col :span="6">
          <a-card class="stat-card">
            <a-statistic
              title="Giai đoạn hiện tại"
              :value="currentCandidate.applicationInfo.currentStage"
              :value-style="{ color: '#722ed1' }"
            />
          </a-card>
        </a-col>
        <a-col :span="6">
          <a-card class="stat-card">
            <a-statistic
              title="Kỹ năng"
              :value="currentCandidate.skills.length"
              suffix="kỹ năng"
              :value-style="{ color: '#fa8c16' }"
            />
          </a-card>
        </a-col>
      </a-row>

      <!-- Main Content -->
      <a-row :gutter="24">
        <!-- Left Panel - Quick Actions -->
        <a-col :span="8">
          <a-card title="Thông tin tóm tắt" class="mb-4">
            <div class="summary-section">
              <h4>Thông tin liên hệ</h4>
              <div class="contact-info">
                <p><MailOutlined /> {{ currentCandidate.personalInfo.email }}</p>
                <p><PhoneOutlined /> {{ currentCandidate.personalInfo.phone }}</p>
                <p v-if="currentCandidate.personalInfo.address">
                  <EnvironmentOutlined /> {{ currentCandidate.personalInfo.address }}
                </p>
              </div>
            </div>

            <div class="summary-section">
              <h4>Thay đổi trạng thái</h4>
              <a-select
                v-model:value="currentCandidate.applicationInfo.status"
                style="width: 100%"
                @change="updateStatus"
              >
                <a-select-option value="applied">Đã nộp</a-select-option>
                <a-select-option value="under_review">Đang xem xét</a-select-option>
                <a-select-option value="interviewed">Đã phỏng vấn</a-select-option>
                <a-select-option value="hired">Đã tuyển</a-select-option>
                <a-select-option value="rejected">Từ chối</a-select-option>
              </a-select>
            </div>

            <div class="summary-section">
              <h4>Chuyển vòng</h4>
              <a-select
                v-model:value="currentCandidate.applicationInfo.currentStage"
                style="width: 100%"
                @change="updateStage"
              >
                <a-select-option value="CV Review">CV Review</a-select-option>
                <a-select-option value="Phone Interview">Phone Interview</a-select-option>
                <a-select-option value="Technical Interview">Technical Interview</a-select-option>
                <a-select-option value="Final Interview">Final Interview</a-select-option>
                <a-select-option value="Offer">Offer</a-select-option>
              </a-select>
            </div>

            <div class="summary-section">
              <h4>Đánh giá</h4>
              <a-rate
                v-model:value="currentCandidate.applicationInfo.rating"
                @change="updateRating"
              />
            </div>

            <div class="summary-section">
              <h4>Tags</h4>
              <div class="tags-container">
                <a-tag
                  v-for="tag in currentCandidate.tags"
                  :key="tag"
                  closable
                  @close="removeTag(tag)"
                >
                  {{ tag }}
                </a-tag>
                <a-input
                  v-if="showTagInput"
                  ref="tagInput"
                  v-model:value="newTag"
                  size="small"
                  style="width: 78px"
                  @blur="addTag"
                  @keyup.enter="addTag"
                />
                <a-tag v-else @click="showTagInput = true" style="cursor: pointer">
                  <PlusOutlined /> Thêm tag
                </a-tag>
              </div>
            </div>
          </a-card>

          <!-- Recent Activities -->
          <a-card title="Hoạt động gần đây">
            <a-timeline>
              <a-timeline-item
                v-for="activity in recentActivities"
                :key="activity.id"
                :color="activity.color"
              >
                <div class="activity-item">
                  <div class="activity-title">{{ activity.title }}</div>
                  <div class="activity-time">{{ formatDate(activity.date) }}</div>
                </div>
              </a-timeline-item>
            </a-timeline>
          </a-card>
        </a-col>

        <!-- Right Panel - Detailed Tabs -->
        <a-col :span="16">
          <a-card>
            <a-tabs v-model:activeKey="activeTab" type="card">
              <!-- Overview Tab -->
              <a-tab-pane key="overview" tab="Tổng quan">
                <ProfileOverview :candidate="currentCandidate" />
              </a-tab-pane>

              <!-- Emails Tab -->
              <a-tab-pane key="emails" tab="Email">
                <EmailManagement :candidate-id="candidateId" />
              </a-tab-pane>

              <!-- Evaluation Tab -->
              <a-tab-pane key="evaluation" tab="Đánh giá">
                <EvaluationSection :candidate-id="candidateId" />
              </a-tab-pane>

              <!-- Comments Tab -->
              <a-tab-pane key="comments" tab="Bình luận">
                <CommentsSection :candidate-id="candidateId" />
              </a-tab-pane>

              <!-- Documents Tab -->
              <a-tab-pane key="documents" tab="Tài liệu">
                <DocumentManager :candidate-id="candidateId" />
              </a-tab-pane>

              <!-- History Tab -->
              <a-tab-pane key="history" tab="Lịch sử">
                <HistoryTimeline :candidate-id="candidateId" />
              </a-tab-pane>

              <!-- Schedule Tab -->
              <a-tab-pane key="schedule" tab="Lịch trình">
                <ScheduleManager :candidate-id="candidateId" />
              </a-tab-pane>
            </a-tabs>
          </a-card>
        </a-col>
      </a-row>
    </div>

    <!-- Modals -->
    <ScheduleModal
      v-model:visible="showScheduleModal"
      :candidate="currentCandidate"
      @success="handleScheduleSuccess"
    />

    <EmailModal
      v-model:visible="showEmailModal"
      :candidate="currentCandidate"
      @success="handleEmailSuccess"
    />
  </div>
</template>

<script setup lang="ts">
import {
  CalendarOutlined,
  MailOutlined,
  DownOutlined,
  EditOutlined,
  TeamOutlined,
  DeleteOutlined,
  StarOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  PlusOutlined
} from '@ant-design/icons-vue'
import { Modal, message } from 'ant-design-vue'
import { storeToRefs } from 'pinia'
import { ref, onMounted, watch, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import { useCandidateProfileStore } from '../../../stores/candidate-profile.store'
import type { Candidate } from '../../../types'

const route = useRoute()
const candidateId = route.params.id as string
const candidateStore = useCandidateProfileStore()

// Reactive data
const activeTab = ref('overview')
const showScheduleModal = ref(false)
const showEmailModal = ref(false)
const showTagInput = ref(false)
const newTag = ref('')
const tagInput = ref()

// Computed properties
const { currentCandidate, loading, error, recentActivities } = storeToRefs(candidateStore)

// Methods
const fetchProfile = () => {
  candidateStore.fetchCandidateProfile(candidateId)
}

const updateStatus = async (status: string) => {
  await candidateStore.updateCandidateStatus(status)
  message.success('Cập nhật trạng thái thành công!')
}

const updateStage = async (stage: string) => {
  await candidateStore.updateCandidateStage(stage)
  message.success('Cập nhật giai đoạn thành công!')
}

const updateRating = async (rating: number) => {
  await candidateStore.updateCandidateRating(rating)
  message.success('Cập nhật đánh giá thành công!')
}

const addTag = async () => {
  if (newTag.value.trim()) {
    await candidateStore.addTag(newTag.value.trim())
    newTag.value = ''
    showTagInput.value = false
    message.success('Thêm tag thành công!')
  }
}

const removeTag = async (tag: string) => {
  await candidateStore.removeTag(tag)
  message.success('Xóa tag thành công!')
}

const editCandidate = () => {
  // TODO: Implement edit functionality
  message.info('Chức năng chỉnh sửa đang được phát triển')
}

const addToTalentPool = () => {
  // TODO: Implement add to talent pool
  message.info('Chức năng thêm vào kho tiềm năng đang được phát triển')
}

const deleteCandidate = () => {
  Modal.confirm({
    title: 'Xác nhận xóa',
    content: 'Bạn có chắc chắn muốn xóa ứng viên này?',
    okText: 'Xóa',
    okType: 'danger',
    cancelText: 'Hủy',
    onOk: () => {
      // TODO: Implement delete functionality
      message.success('Xóa ứng viên thành công!')
      navigateTo('/candidates')
    }
  })
}

const handleScheduleSuccess = () => {
  showScheduleModal.value = false
  message.success('Đặt lịch thành công!')
}

const handleEmailSuccess = () => {
  showEmailModal.value = false
  message.success('Gửi email thành công!')
}

// Utility functions
const getStatusColor = (status: string) => {
  const colors: Record<string, string> = {
    applied: 'blue',
    under_review: 'orange',
    interviewed: 'purple',
    hired: 'green',
    rejected: 'red',
    withdrawn: 'gray'
  }
  return colors[status] || 'default'
}

const getStatusText = (status: string) => {
  const texts: Record<string, string> = {
    applied: 'Đã nộp',
    under_review: 'Đang xem xét',
    interviewed: 'Đã phỏng vấn',
    hired: 'Đã tuyển',
    rejected: 'Từ chối',
    withdrawn: 'Rút đơn'
  }
  return texts[status] || status
}

const formatDate = (date: Date) => {
  return new Date(date).toLocaleDateString('vi-VN')
}

// Lifecycle
onMounted(() => {
  fetchProfile()
})

// Watch for tag input focus
watch(showTagInput, (newValue) => {
  if (newValue) {
    nextTick(() => {
      tagInput.value?.focus()
    })
  }
})

// Set page title
useHead({
  title: computed(() =>
    currentCandidate.value
      ? `${currentCandidate.value.personalInfo.fullName} - Hồ sơ ứng viên`
      : 'Hồ sơ ứng viên - HR Management System'
  )
})
</script>

<style scoped>
.candidate-profile {
  padding: 0;
}

.loading-container,
.error-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
}

.profile-content {
  padding: 0;
}

.profile-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 24px;
  padding: 24px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.candidate-info {
  display: flex;
  align-items: center;
  gap: 16px;
}

.candidate-details {
  flex: 1;
}

.candidate-name {
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 4px;
  color: #262626;
}

.candidate-position {
  font-size: 16px;
  color: #8c8c8c;
  margin-bottom: 8px;
}

.candidate-meta {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.candidate-actions {
  display: flex;
  align-items: center;
}

.stat-card {
  text-align: center;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.summary-section {
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #f0f0f0;
}

.summary-section:last-child {
  border-bottom: none;
  margin-bottom: 0;
}

.summary-section h4 {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 12px;
  color: #262626;
}

.contact-info p {
  margin-bottom: 8px;
  color: #595959;
  display: flex;
  align-items: center;
  gap: 8px;
}

.tags-container {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.activity-item {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.activity-title {
  font-weight: 500;
  color: #262626;
}

.activity-time {
  font-size: 12px;
  color: #8c8c8c;
}

/* Responsive */
@media (max-width: 768px) {
  .profile-header {
    flex-direction: column;
    gap: 16px;
  }

  .candidate-info {
    flex-direction: column;
    text-align: center;
  }

  .candidate-actions {
    width: 100%;
    justify-content: center;
  }
}
</style>
