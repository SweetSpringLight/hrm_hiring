<template>
  <a-modal
    :open="visible"
    :title="`Hồ sơ ứng viên - ${
      currentCandidate?.personalInfo?.fullName || ''
    }`"
    width="90%"
    :body-style="{ maxHeight: '85vh', overflow: 'hidden' }"
    centered
    :footer="null"
    @cancel="handleClose"
    @update:open="(value) => emit('update:visible', value)"
  >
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
          <a-button type="primary" @click="fetchProfile"> Thử lại </a-button>
        </template>
      </a-result>
    </div>

    <div v-else-if="currentCandidate" class="profile-content">
      <!-- Top Header -->
      <!-- <div class="profile-header">
        <div class="candidate-name-section">
            <h1 class="candidate-name">{{ currentCandidate.personalInfo.fullName }}</h1>
            <div class="candidate-meta">
            <span class="application-date">Ứng tuyển ngày {{ formatDate(currentCandidate.applicationInfo.appliedDate) }}</span>
            <a-rate
              v-model:value="currentCandidate.applicationInfo.rating"
              disabled
              :count="5"
              class="rating-stars"
            />
          </div>
        </div>
        <div class="header-actions">
          <a-button type="primary" @click="showScheduleModal = true">
              <CalendarOutlined />
              Đặt lịch
            </a-button>
              <a-button>
            <MoreOutlined />
              </a-button>
        </div>
      </div> -->
      <!-- Main Layout -->
      <div class="main-layout">
        <!-- Left Sidebar -->
        <div class="left-sidebar">
          <!-- Application Information -->
          <div class="sidebar-section">
            <h4 class="section-title">THÔNG TIN ỨNG TUYỂN</h4>
            <div class="position-info">
              <div
                v-if="currentCandidate.applicationInfo.position"
                class="position-item"
              >
                <div class="status-dot green"></div>
                <span>{{ currentCandidate.applicationInfo.position }}</span>
              </div>
              <div v-else class="position-item">
                <div class="status-dot red"></div>
                <span>Không có vị trí</span>
              </div>
            </div>
            <div class="progress-section">
              <div class="progress-bar">
                <div class="progress-step rejected">Bị loại</div>
                <div class="progress-step">Đang xem xét</div>
                <div class="progress-step">Phỏng vấn</div>
                <div class="progress-step">Quyết định</div>
                <div class="progress-step">Hoàn thành</div>
              </div>
              <div class="progress-actions">
                <a-button size="small" @click="updateStatus('under_review')">
                  <ReloadOutlined />
                  Chuyển trạng thái
                </a-button>
                <a-button size="small">
                  <MoreOutlined />
                </a-button>
              </div>
            </div>
          </div>

          <!-- Recruiter -->
          <div class="sidebar-section">
            <h4 class="section-title">Nhân sự khai thác</h4>
            <div class="recruiter-info">
              <div class="recruiter-avatar">LU</div>
              <span>Lê Thị Tố Uyên</span>
            </div>
          </div>

          <!-- Tags -->
          <div class="sidebar-section">
            <h4 class="section-title">Gắn thẻ +</h4>
            <div class="tags-container">
              <a-tag
                color="green"
                closable
                @close="removeTag('Ngoại hình sáng')"
                >Ngoại hình sáng</a-tag
              >
              <a-tag color="orange" closable @close="removeTag('CV tốt')"
                >CV tốt</a-tag
              >
              <a-tag
                color="orange"
                closable
                @close="removeTag('Có kinh nghiệm')"
                >Có kinh nghiệm</a-tag
              >
            </div>
          </div>

          <!-- Personal Information -->
          <div class="sidebar-section">
            <h4 class="section-title">THÔNG TIN CÁ NHÂN</h4>
            <div class="personal-info">
              <div class="info-item">
                <PhoneOutlined />
                <span>{{ currentCandidate.personalInfo.phone }}</span>
              </div>
              <div class="info-item">
                <MailOutlined />
                <span>{{ currentCandidate.personalInfo.email }}</span>
              </div>
              <div class="info-item">
                <CalendarOutlined />
                <span>{{
                  currentCandidate.personalInfo.dateOfBirth || "25/08/2002"
                }}</span>
              </div>
              <div class="info-item">
                <UserOutlined />
                <span>{{ currentCandidate.personalInfo.gender || "Nữ" }}</span>
              </div>
              <div class="info-item">
                <EnvironmentOutlined />
                <span>{{
                  currentCandidate.personalInfo.address || "Bắc Từ Liêm, Hà Nội"
                }}</span>
              </div>
              <div class="info-item">
                <MessageOutlined />
                <span>{{ currentCandidate.personalInfo.phone }}</span>
              </div>
            </div>
          </div>

          <!-- Education -->
          <div class="sidebar-section">
            <h4 class="section-title">HỌC VẤN</h4>
            <div class="education-info">
              <div class="education-item">
                <h5>Cử nhân đại học</h5>
                <p><strong>Nơi đào tạo:</strong> Học viện Tài chính</p>
                <p><strong>Chuyên ngành:</strong> Kinh tế đầu tư</p>
              </div>
            </div>
          </div>

          <!-- Follow Button -->
          <div class="follow-section">
            <a-button type="primary" class="follow-btn">
              <BookOutlined />
              Đang theo dõi
            </a-button>
          </div>
        </div>

        <!-- Main Content -->
        <div class="main-content">
          <a-tabs
            v-model:activeKey="activeTab"
            class="main-content-tabs"
          >
            <!-- Overview Tab with CV Viewer -->

            <a-tab-pane key="overview" tab="Tổng quan">
              <div class="overview-content">
                <a-radio-group v-model:value="overviewActiveTab" style="margin:  0 16px">
                    <a-radio-button value="cv">CV Ứng viên</a-radio-button>
                    <a-radio-button value="summary">Tóm tắt CV</a-radio-button>
                    <a-radio-button value="application">Thông tin ứng tuyển</a-radio-button>
                </a-radio-group>
                <a-tabs
                  v-model:activeKey="overviewActiveTab"
                  type="card"
                  size="small"
                  class="overview-tabs"
                >
                  <!-- CV Ứng viên Tab -->
                  <a-tab-pane key="cv" tab="CV Ứng viên">
                    <div class="cv-viewer-section">
                      <div class="cv-actions">
                        <a-button type="primary">
                          <UploadOutlined />
                          Tải lên CV mới
                        </a-button>
                        <div class="cv-tools">
                          <a-button size="small"><StarOutlined /></a-button>
                          <a-button size="small"><DownloadOutlined /></a-button>
                          <a-button size="small"><PrinterOutlined /></a-button>
                          <a-button size="small"><ExpandOutlined /></a-button>
                        </div>
                      </div>

                      <div class="cv-content">
                        <div class="cv-document">
                          <div class="cv-header">
                            <div class="candidate-photo">
                              <a-avatar
                                :size="120"
                                :src="currentCandidate.personalInfo.avatar"
                              >
                                {{
                                  currentCandidate.personalInfo.fullName.charAt(
                                    0
                                  )
                                }}
                              </a-avatar>
                            </div>
                            <div class="candidate-cv-info">
                              <h1 class="cv-name">
                                {{
                                  currentCandidate.personalInfo.fullName.toUpperCase()
                                }}
                              </h1>
                              <p class="cv-position">NHÂN VIÊN</p>
                            </div>
                          </div>

                          <div class="cv-section">
                            <div class="section-header">
                              <InfoCircleOutlined />
                              <span>Mục tiêu nghề nghiệp</span>
                            </div>
                            <div class="section-content">
                              <p>
                                Sinh viên tốt nghiệp chuyên ngành Kinh tế đầu tư
                                trường Học viện Tài chính. Tôi đang tìm kiếm một
                                vị trí toàn thời gian trong lĩnh vực tài chính,
                                nơi tôi có thể sử dụng kiến thức về phân tích
                                thị trường của mình để giúp tổ chức cải thiện
                                kết quả kinh doanh.
                              </p>
                            </div>
                          </div>

                          <div class="cv-section">
                            <div class="section-header">
                              <ReadOutlined />
                              <span>Học vấn</span>
                            </div>
                            <div class="section-content">
                              <div class="education-item">
                                <div class="education-main">
                                  <span class="education-major"
                                    >Kinh tế đầu tư</span
                                  >
                                  <span class="education-grade">Khá</span>
                                </div>
                                <div class="education-details">
                                  <span class="education-period"
                                    >10-2020 - 08-2024</span
                                  >
                                  <span class="education-school"
                                    >Học viện Tài chính</span
                                  >
                                </div>
                              </div>
                            </div>
                          </div>

                          <div class="cv-section">
                            <div class="section-header">
                              <PhoneOutlined />
                              <span>Liên hệ</span>
                            </div>
                            <div class="section-content">
                              <p>Thông tin liên hệ sẽ được hiển thị ở đây...</p>
                            </div>
                          </div>

                          <div class="cv-section">
                            <div class="section-header">
                              <RiseOutlined />
                              <span>Kinh nghiệm làm việc</span>
                            </div>
                            <div class="section-content">
                              <p>
                                Kinh nghiệm làm việc sẽ được hiển thị ở đây...
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div class="cv-pagination">
                        <a-button size="small"><MinusOutlined /></a-button>
                        <span>Trang 1 / 1</span>
                        <a-button size="small"><PlusOutlined /></a-button>
                      </div>
                    </div>
                  </a-tab-pane>

                  <!-- Tóm tắt CV Tab -->
                  <a-tab-pane key="summary" tab="Tóm tắt CV">
                    <div class="empty-tab-content">
                      <a-empty
                        description="Nội dung tóm tắt CV sẽ được hiển thị ở đây"
                      />
                    </div>
                  </a-tab-pane>

                  <!-- Thông tin ứng tuyển Tab -->
                  <a-tab-pane key="application" tab="Thông tin ứng tuyển">
                    <div class="empty-tab-content">
                      <a-empty
                        description="Thông tin ứng tuyển sẽ được hiển thị ở đây"
                      />
                    </div>
                  </a-tab-pane>
                </a-tabs>
              </div>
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
        </div>
      </div>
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
  </a-modal>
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
  PlusOutlined,
  MoreOutlined,
  ReloadOutlined,
  UserOutlined,
  MessageOutlined,
  BookOutlined,
  UploadOutlined,
  DownloadOutlined,
  PrinterOutlined,
  ExpandOutlined,
  InfoCircleOutlined,
  ReadOutlined,
  RiseOutlined,
  MinusOutlined,
} from "@ant-design/icons-vue";
import { Modal, message } from "ant-design-vue";
import { storeToRefs } from "pinia";
import { ref, watch, nextTick, computed, defineAsyncComponent } from "vue";
import { useCandidateProfileStore } from "../stores/candidate-profile.store";
import { useDateFormat } from "../composables/useDateFormat";
import { useStatusHelpers } from "../composables/useStatusHelpers";
import type { Candidate } from "../types";

// Lazy load heavy components
const ProfileOverview = defineAsyncComponent(
  () => import("./ProfileOverview.vue")
);
const EmailManagement = defineAsyncComponent(
  () => import("./EmailManagement.vue")
);
const EvaluationSection = defineAsyncComponent(
  () => import("./EvaluationSection.vue")
);
const CommentsSection = defineAsyncComponent(
  () => import("./CommentsSection.vue")
);
const DocumentManager = defineAsyncComponent(
  () => import("./DocumentManager.vue")
);
const HistoryTimeline = defineAsyncComponent(
  () => import("./HistoryTimeline.vue")
);
const ScheduleManager = defineAsyncComponent(
  () => import("./ScheduleManager.vue")
);
const ScheduleModal = defineAsyncComponent(() => import("./ScheduleModal.vue"));
const EmailModal = defineAsyncComponent(() => import("./EmailModal.vue"));

// Props
interface Props {
  visible: boolean;
  candidateId?: string;
}

const props = withDefaults(defineProps<Props>(), {
  visible: false,
  candidateId: "",
});

// Emits
const emit = defineEmits<{
  "update:visible": [value: boolean];
}>();

// Store and composables
const candidateStore = useCandidateProfileStore();
const { formatDate } = useDateFormat();
const { getStatusColor, getStatusText } = useStatusHelpers();

// Reactive data
const activeTab = ref("overview");
const overviewActiveTab = ref("cv");
const showScheduleModal = ref(false);
const showEmailModal = ref(false);
const showTagInput = ref(false);
const newTag = ref("");
const tagInput = ref();

// Computed properties
const { currentCandidate, loading, error } = storeToRefs(candidateStore);
const recentActivities = computed(() => candidateStore.getRecentActivities);

// Computed for candidateId
const candidateId = computed(() => props.candidateId);

// Methods
const fetchProfile = () => {
  if (candidateId.value) {
    candidateStore.fetchCandidateProfile(candidateId.value);
  }
};

const updateStatus = async (status: any) => {
  if (typeof status === "string") {
    await candidateStore.updateCandidateStatus(status);
    message.success("Cập nhật trạng thái thành công!");
  }
};

const updateStage = async (stage: any) => {
  if (typeof stage === "string") {
    await candidateStore.updateCandidateStage(stage);
    message.success("Cập nhật giai đoạn thành công!");
  }
};

const updateRating = async (rating: number) => {
  await candidateStore.updateCandidateRating(rating);
  message.success("Cập nhật đánh giá thành công!");
};

const addTag = async () => {
  if (newTag.value.trim()) {
    await candidateStore.addTag(newTag.value.trim());
    newTag.value = "";
    showTagInput.value = false;
    message.success("Thêm tag thành công!");
  }
};

const removeTag = async (tag: string) => {
  await candidateStore.removeTag(tag);
  message.success("Xóa tag thành công!");
};

const editCandidate = () => {
  // TODO: Implement edit functionality
  message.info("Chức năng chỉnh sửa đang được phát triển");
};

const addToTalentPool = () => {
  // TODO: Implement add to talent pool
  message.info("Chức năng thêm vào kho tiềm năng đang được phát triển");
};

const deleteCandidate = () => {
  Modal.confirm({
    title: "Xác nhận xóa",
    content: "Bạn có chắc chắn muốn xóa ứng viên này?",
    okText: "Xóa",
    okType: "danger",
    cancelText: "Hủy",
    onOk: () => {
      // TODO: Implement delete functionality
      message.success("Xóa ứng viên thành công!");
      handleClose();
    },
  });
};

const handleScheduleSuccess = () => {
  showScheduleModal.value = false;
  message.success("Đặt lịch thành công!");
};

const handleEmailSuccess = () => {
  showEmailModal.value = false;
  message.success("Gửi email thành công!");
};

const handleClose = () => {
  emit("update:visible", false);
};

// Utility functions are now imported from composables

// Watch for visibility changes
watch(
  () => props.visible,
  (newVisible) => {
    if (newVisible && candidateId.value) {
      fetchProfile();
    }
  }
);

// Watch for candidateId changes
watch(
  () => props.candidateId,
  (newId) => {
    if (newId && props.visible) {
      fetchProfile();
    }
  }
);

// Watch for tag input focus
watch(showTagInput, (newValue) => {
  if (newValue) {
    nextTick(() => {
      tagInput.value?.focus();
    });
  }
});
</script>

<style scoped>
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

.candidate-name-section {
  flex: 1;
}

.candidate-name {
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 8px;
  color: #262626;
}

.candidate-meta {
  display: flex;
  align-items: center;
  gap: 16px;
}

.application-date {
  color: #8c8c8c;
  font-size: 14px;
}

.rating-stars {
  font-size: 16px;
}

.header-actions {
  display: flex;
  gap: 8px;
}

.main-tabs {
  padding: 0 24px;
}

.main-tabs :deep(.ant-tabs-nav) {
  margin-bottom: 0;
}

.main-tabs :deep(.ant-tabs-tab) {
  padding: 12px 16px;
  font-weight: 500;
}

/* Main Layout */
.main-layout {
  display: flex;
  min-height: 600px;
  height: 85vh;
  border-top: 1px solid #f0f0f0;
}

/* Left Sidebar */
.left-sidebar {
  width: 320px;
  background: #fff;
  padding-right: 16px;
  height: 100%;
  overflow-y: auto;
  border-right: 1px solid #f0f0f0;
}

.sidebar-section {
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #f0f0f0;
}

.sidebar-section:last-child {
  border-bottom: none;
  margin-bottom: 0;
}

.section-title {
  font-size: 12px;
  font-weight: 600;
  color: #8c8c8c;
  margin-bottom: 12px;
  text-transform: uppercase;
}

.position-info {
  margin-bottom: 16px;
}

.position-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.status-dot.green {
  background-color: #52c41a;
}

.status-dot.red {
  background-color: #ff4d4f;
}

.progress-section {
  margin-top: 12px;
}

.progress-bar {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}

.progress-step {
  flex: 1;
  padding: 4px 8px;
  text-align: center;
  font-size: 12px;
  border-radius: 4px;
  background: #f5f5f5;
  color: #8c8c8c;
}

.progress-step.rejected {
  background: #ff4d4f;
  color: #fff;
}

.progress-actions {
  display: flex;
  gap: 8px;
  justify-content: space-between;
}

.recruiter-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.recruiter-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #722ed1;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
}

.tags-container {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.personal-info {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #595959;
}

.education-info {
  margin-top: 8px;
}

.education-item h5 {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 8px;
  color: #262626;
}

.education-item p {
  font-size: 12px;
  color: #8c8c8c;
  margin-bottom: 4px;
}

.follow-section {
  margin-top: 16px;
}

.follow-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

/* Main Content */
.main-content {
  flex: 1;
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
}

.main-content-tabs {
  height: 100%;
}
.main-content-tabs :deep(.ant-tabs-content-holder) {
    flex-grow: 1;
    overflow-y: auto;
}
.overview-content {
  padding: 0;
}
:deep(.ant-tabs-nav) {
    padding: 0 16px;
}
.overview-content :deep(.ant-tabs-nav) {
    display: none;
}
.overview-tabs {
  height: 100%;
}

.overview-tabs :deep(.ant-tabs-nav) {
  margin-bottom: 0;
  /* background: #fafafa; */
  padding: 0 16px;
}

.overview-tabs :deep(.ant-tabs-tab) {
  padding: 12px 16px;
  font-weight: 500;
  border-radius: 8px 8px 0 0;
}

.overview-tabs :deep(.ant-tabs-tab-active) {
  background: #fff;
  border-bottom: 1px solid #fff;
}

.overview-tabs :deep(.ant-tabs-content-holder) {
  background: #fff;
  border-radius: 0 0 8px 8px;
}

.empty-tab-content {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
  padding: 40px;
}

.cv-viewer-section {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.cv-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  border-bottom: 1px solid #f0f0f0;
  background: #fafafa;
}

.cv-tools {
  display: flex;
  gap: 8px;
}

.cv-content {
  flex: 1;
  padding: 24px;
  overflow-y: auto;
  background: #f8f9fa;
}

.cv-document {
  background: #fff;
  border-radius: 8px;
  padding: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  max-width: 800px;
  margin: 0 auto;
}

.cv-header {
  text-align: center;
  margin-bottom: 32px;
}

.candidate-photo {
  margin-bottom: 16px;
}

.candidate-cv-info {
  text-align: center;
}

.cv-name {
  font-size: 28px;
  font-weight: 700;
  color: #262626;
  margin-bottom: 8px;
  letter-spacing: 1px;
}

.cv-position {
  font-size: 16px;
  color: #8c8c8c;
  font-style: italic;
  margin-bottom: 0;
}

.cv-section {
  margin-bottom: 24px;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #404040;
  color: #fff;
  padding: 8px 12px;
  border-radius: 4px;
  font-weight: 600;
  font-size: 14px;
  margin-bottom: 12px;
}

.section-content {
  padding-left: 8px;
}

.section-content p {
  margin-bottom: 8px;
  line-height: 1.6;
  color: #262626;
}

.education-item {
  margin-bottom: 12px;
}

.education-main {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}

.education-major {
  font-weight: 600;
  color: #262626;
}

.education-grade {
  color: #8c8c8c;
  font-size: 12px;
}

.education-details {
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: #8c8c8c;
}

.cv-pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 16px;
  background: #fafafa;
  border-top: 1px solid #f0f0f0;
}

/* Responsive */
@media (max-width: 1200px) {
  .main-layout {
    flex-direction: column;
  }

  .left-sidebar {
    width: 100%;
  }
}

@media (max-width: 768px) {
  .candidate-meta {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }

  .header-actions {
    width: 100%;
    justify-content: flex-start;
  }

  .cv-document {
    padding: 16px;
  }

  .cv-name {
    font-size: 24px;
  }
}
</style>
