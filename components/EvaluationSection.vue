<template>
  <div class="evaluation-section">
    <div class="evaluation-header">
      <a-button type="primary" @click="showEvaluationModal = true">
        <PlusOutlined />
        Thêm đánh giá
      </a-button>
    </div>

    <a-row :gutter="[16, 16]">
      <!-- Overall Rating -->
      <a-col :span="24">
        <a-card title="Đánh giá tổng quan" size="small">
          <div class="overall-rating">
            <a-rate
              :value="overallRating"
              disabled
              :count="5"
              style="font-size: 24px"
            />
            <span class="rating-text">{{ overallRating }}/5</span>
          </div>
        </a-card>
      </a-col>

      <!-- Rating Breakdown -->
      <a-col :span="12">
        <a-card title="Phân tích đánh giá" size="small">
          <div class="rating-breakdown">
            <div
              v-for="category in ratingCategories"
              :key="category.name"
              class="rating-item"
            >
              <div class="rating-label">{{ category.name }}</div>
              <div class="rating-bar">
                <div
                  class="rating-fill"
                  :style="{ width: (category.score / 5) * 100 + '%' }"
                ></div>
              </div>
              <div class="rating-score">{{ category.score }}/5</div>
            </div>
          </div>
        </a-card>
      </a-col>

      <!-- Evaluators -->
      <a-col :span="12">
        <a-card title="Người đánh giá" size="small">
          <a-list
            :data-source="evaluators"
            size="small"
          >
            <template #renderItem="{ item }">
              <a-list-item>
                <a-list-item-meta>
                  <template #avatar>
                    <a-avatar>{{ item.name.charAt(0) }}</a-avatar>
                  </template>
                  <template #title>
                    {{ item.name }}
                  </template>
                  <template #description>
                    {{ item.role }}
                  </template>
                </a-list-item-meta>
                <template #actions>
                  <a-rate :value="item.rating" disabled :count="5" />
                </template>
              </a-list-item>
            </template>
          </a-list>
        </a-card>
      </a-col>
    </a-row>

    <!-- Evaluation History -->
    <a-card title="Lịch sử đánh giá" class="mt-4" size="small">
      <a-list
        :data-source="evaluations"
        :loading="loading"
        item-layout="vertical"
      >
        <template #renderItem="{ item }">
          <a-list-item>
            <a-list-item-meta>
              <template #title>
                <div class="evaluation-title">
                  {{ item.evaluator }}
                  <a-rate :value="item.score" disabled :count="5" />
                </div>
              </template>
              <template #description>
                {{ item.category }} - {{ formatDate(item.createdAt) }}
              </template>
            </a-list-item-meta>
            <div class="evaluation-content">
              <p><strong>Điểm mạnh:</strong></p>
              <ul>
                <li v-for="strength in item.strengths" :key="strength">
                  {{ strength }}
                </li>
              </ul>
              <p><strong>Điểm cần cải thiện:</strong></p>
              <ul>
                <li v-for="weakness in item.weaknesses" :key="weakness">
                  {{ weakness }}
                </li>
              </ul>
              <p><strong>Nhận xét:</strong> {{ item.comments }}</p>
            </div>
            <template #actions>
              <a @click="editEvaluation(item)">Chỉnh sửa</a>
              <a @click="deleteEvaluation(item.id)">Xóa</a>
            </template>
          </a-list-item>
        </template>
      </a-list>
    </a-card>

    <!-- Add Evaluation Modal -->
    <EvaluationModal
      v-model:visible="showEvaluationModal"
      :candidate-id="candidateId"
      @success="handleEvaluationAdded"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Modal, message } from 'ant-design-vue'
import { PlusOutlined } from '@ant-design/icons-vue'
// Modal components will be imported dynamically

interface Props {
  candidateId: string
}

const props = defineProps<Props>()

const loading = ref(false)
const showEvaluationModal = ref(false)

// Mock data
const overallRating = ref(4.2)

const ratingCategories = ref([
  { name: 'Kỹ năng kỹ thuật', score: 4.5 },
  { name: 'Kinh nghiệm', score: 4.0 },
  { name: 'Giao tiếp', score: 4.2 },
  { name: 'Làm việc nhóm', score: 4.1 },
  { name: 'Khả năng học hỏi', score: 4.3 }
])

const evaluators = ref([
  { name: 'HR Manager', role: 'HR Manager', rating: 4 },
  { name: 'Tech Lead', role: 'Technical Lead', rating: 5 },
  { name: 'Team Lead', role: 'Team Lead', rating: 4 }
])

const evaluations = ref([
  {
    id: '1',
    evaluator: 'Tech Lead',
    category: 'Technical Skills',
    score: 5,
    strengths: ['Strong Vue.js knowledge', 'Good problem solving'],
    weaknesses: ['Limited backend experience'],
    comments: 'Excellent technical skills, would be a great addition to the team.',
    createdAt: new Date('2024-01-20')
  },
  {
    id: '2',
    evaluator: 'HR Manager',
    category: 'Overall',
    score: 4,
    strengths: ['Good communication', 'Professional attitude'],
    weaknesses: ['Could improve presentation skills'],
    comments: 'Good candidate with strong potential.',
    createdAt: new Date('2024-01-19')
  }
])

const formatDate = (date: Date) => {
  return new Date(date).toLocaleDateString('vi-VN')
}

const editEvaluation = (evaluation: any) => {
  message.info('Chức năng chỉnh sửa đánh giá đang được phát triển')
}

const deleteEvaluation = (evaluationId: string) => {
  Modal.confirm({
    title: 'Xác nhận xóa',
    content: 'Bạn có chắc chắn muốn xóa đánh giá này?',
    okType: 'danger',
    onOk: () => {
      message.success('Đánh giá đã được xóa!')
    }
  })
}

const handleEvaluationAdded = () => {
  showEvaluationModal.value = false
  message.success('Đánh giá đã được thêm thành công!')
}
</script>

<style scoped>
.mt-4 {
    margin-top: 16px;
}
.evaluation-section {
  padding: 0 16px;
}

.evaluation-header {
  margin-bottom: 16px;
  display: flex;
  justify-content: flex-end;
}

.overall-rating {
  display: flex;
  align-items: center;
  gap: 16px;
  justify-content: center;
  padding: 20px;
}

.rating-text {
  font-size: 18px;
  font-weight: 600;
  color: #1890ff;
}

.rating-breakdown {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.rating-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.rating-label {
  min-width: 120px;
  font-size: 14px;
  color: #262626;
}

.rating-bar {
  flex: 1;
  height: 8px;
  background: #f5f5f5;
  border-radius: 4px;
  overflow: hidden;
}

.rating-fill {
  height: 100%;
  background: linear-gradient(90deg, #52c41a, #73d13d);
  transition: width 0.3s ease;
}

.rating-score {
  min-width: 40px;
  text-align: right;
  font-weight: 500;
  color: #262626;
}

.evaluation-title {
  display: flex;
  align-items: center;
  gap: 12px;
}

.evaluation-content {
  color: #595959;
  line-height: 1.6;
}

.evaluation-content p {
  margin-bottom: 8px;
}

.evaluation-content ul {
  margin-bottom: 12px;
  padding-left: 20px;
}

.evaluation-content li {
  margin-bottom: 4px;
}
</style>
