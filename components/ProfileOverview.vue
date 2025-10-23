<template>
  <div class="profile-overview">
    <a-row :gutter="[24, 24]">
      <!-- Personal Information -->
      <a-col :span="12">
        <a-card title="Thông tin cá nhân" size="small">
          <a-descriptions :column="1" size="small">
            <a-descriptions-item label="Họ và tên">
              {{ candidate.personalInfo.fullName }}
            </a-descriptions-item>
            <a-descriptions-item label="Email">
              {{ candidate.personalInfo.email }}
            </a-descriptions-item>
            <a-descriptions-item label="Số điện thoại">
              {{ candidate.personalInfo.phone }}
            </a-descriptions-item>
            <a-descriptions-item label="Ngày sinh" v-if="candidate.personalInfo.dateOfBirth">
              {{ formatDate(candidate.personalInfo.dateOfBirth) }}
            </a-descriptions-item>
            <a-descriptions-item label="Địa chỉ" v-if="candidate.personalInfo.address">
              {{ candidate.personalInfo.address }}
            </a-descriptions-item>
          </a-descriptions>
        </a-card>
      </a-col>

      <!-- Application Information -->
      <a-col :span="12">
        <a-card title="Thông tin ứng tuyển" size="small">
          <a-descriptions :column="1" size="small">
            <a-descriptions-item label="Vị trí">
              {{ candidate.applicationInfo.position }}
            </a-descriptions-item>
            <a-descriptions-item label="Phòng ban">
              {{ candidate.applicationInfo.department }}
            </a-descriptions-item>
            <a-descriptions-item label="Ngày ứng tuyển">
              {{ formatDate(candidate.applicationInfo.appliedDate) }}
            </a-descriptions-item>
            <a-descriptions-item label="Nguồn">
              {{ candidate.applicationInfo.source }}
            </a-descriptions-item>
            <a-descriptions-item label="Mức lương mong muốn" v-if="candidate.applicationInfo.expectedSalary">
              {{ formatCurrency(candidate.applicationInfo.expectedSalary) }}
            </a-descriptions-item>
          </a-descriptions>
        </a-card>
      </a-col>
    </a-row>

    <!-- Skills -->
    <a-card title="Kỹ năng" class="mt-4" size="small">
      <div class="skills-container">
        <a-tag
          v-for="skill in candidate.skills"
          :key="skill"
          color="blue"
          class="skill-tag"
        >
          {{ skill }}
        </a-tag>
      </div>
    </a-card>

    <!-- Work Experience -->
    <a-card title="Kinh nghiệm làm việc" class="mt-4" size="small">
      <div v-if="candidate.experience.length === 0" class="empty-state">
        <a-empty description="Chưa có thông tin kinh nghiệm" />
      </div>
      <div v-else class="experience-list">
        <div
          v-for="exp in candidate.experience"
          :key="exp.id"
          class="experience-item"
        >
          <div class="experience-header">
            <h4 class="experience-title">{{ exp.position }}</h4>
            <span class="experience-company">{{ exp.company }}</span>
            <span class="experience-duration">
              {{ formatDate(exp.startDate) }} -
              {{ exp.endDate ? formatDate(exp.endDate) : 'Hiện tại' }}
            </span>
          </div>
          <p class="experience-description">{{ exp.description }}</p>
          <div v-if="exp.achievements.length > 0" class="experience-achievements">
            <h5>Thành tựu:</h5>
            <ul>
              <li v-for="achievement in exp.achievements" :key="achievement">
                {{ achievement }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </a-card>

    <!-- Education -->
    <a-card title="Học vấn" class="mt-4" size="small">
      <div v-if="candidate.education.length === 0" class="empty-state">
        <a-empty description="Chưa có thông tin học vấn" />
      </div>
      <div v-else class="education-list">
        <div
          v-for="edu in candidate.education"
          :key="edu.id"
          class="education-item"
        >
          <div class="education-header">
            <h4 class="education-degree">{{ edu.degree }}</h4>
            <span class="education-field">{{ edu.field }}</span>
            <span class="education-institution">{{ edu.institution }}</span>
            <span class="education-duration">
              {{ formatDate(edu.startDate) }} -
              {{ edu.endDate ? formatDate(edu.endDate) : 'Hiện tại' }}
            </span>
            <span v-if="edu.gpa" class="education-gpa">GPA: {{ edu.gpa }}</span>
          </div>
        </div>
      </div>
    </a-card>

    <!-- Notes -->
    <a-card title="Ghi chú" class="mt-4" size="small">
      <div v-if="candidate.notes" class="notes-content">
        {{ candidate.notes }}
      </div>
      <div v-else class="empty-state">
        <a-empty description="Chưa có ghi chú" />
      </div>
    </a-card>
  </div>
</template>

<script setup lang="ts">
import type { Candidate } from '../types'
import { useDateFormat } from '../composables/useDateFormat'

interface Props {
  candidate: Candidate
}

defineProps<Props>()

const { formatDate, formatCurrency } = useDateFormat()
</script>

<style scoped>
.profile-overview {
  padding: 0;
}

.skills-container {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.skill-tag {
  margin-bottom: 8px;
}

.experience-list,
.education-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.experience-item,
.education-item {
  padding: 16px;
  border: 1px solid #f0f0f0;
  border-radius: 6px;
  background: #fafafa;
}

.experience-header,
.education-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.experience-title,
.education-degree {
  font-weight: 600;
  color: #262626;
  margin: 0;
}

.experience-company,
.education-institution {
  color: #1890ff;
  font-weight: 500;
}

.experience-duration,
.education-duration {
  color: #8c8c8c;
  font-size: 12px;
}

.education-gpa {
  color: #52c41a;
  font-weight: 500;
}

.experience-description {
  color: #595959;
  margin-bottom: 8px;
}

.experience-achievements h5 {
  font-size: 14px;
  font-weight: 600;
  color: #262626;
  margin-bottom: 4px;
}

.experience-achievements ul {
  margin: 0;
  padding-left: 20px;
}

.experience-achievements li {
  color: #595959;
  margin-bottom: 2px;
}

.notes-content {
  color: #595959;
  line-height: 1.6;
}

.empty-state {
  text-align: center;
  padding: 20px;
}

/* Responsive */
@media (max-width: 768px) {
  .experience-header,
  .education-header {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
