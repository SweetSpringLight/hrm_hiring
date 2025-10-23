<template>
  <a-modal
    :open="visible"
    title="Chi tiết ứng viên kho tiềm năng"
    width="800px"
    :footer="null"
    @update:open="emit('update:visible', $event)"
  >
    <div v-if="loading" class="loading-container">
      <a-spin size="large" />
    </div>

    <div v-else-if="candidate" class="candidate-details">
      <div class="header">
        <a-avatar :size="64" :src="candidate.avatar">
          {{ candidate.fullName.charAt(0) }}
        </a-avatar>
        <div class="info">
          <h3 class="name">{{ candidate.fullName }}</h3>
          <div class="meta">
            <span class="position">{{ candidate.preferredPosition }}</span>
            <a-tag :color="getPotentialLevelColor(candidate.potentialLevel)">
              {{ getPotentialLevelText(candidate.potentialLevel) }}
            </a-tag>
            <a-tag :color="getStatusColor(candidate.status)">
              {{ getStatusText(candidate.status) }}
            </a-tag>
          </div>
        </div>
      </div>

      <a-divider />

      <a-row :gutter="[24,24]">
        <a-col :span="12">
          <a-card title="Thông tin liên hệ" size="small">
            <div class="row"><span class="label">Email:</span><a :href="`mailto:${candidate.email}`">{{ candidate.email }}</a></div>
            <div class="row"><span class="label">Điện thoại:</span><a :href="`tel:${candidate.phone}`">{{ candidate.phone }}</a></div>
            <div class="row"><span class="label">Địa điểm:</span><span>{{ candidate.location }}</span></div>
          </a-card>
        </a-col>
        <a-col :span="12">
          <a-card title="Thông tin khác" size="small">
            <div class="row"><span class="label">Đánh giá:</span><a-rate :value="candidate.rating" disabled /></div>
            <div class="row"><span class="label">Tương tác cuối:</span><span>{{ formatDate(candidate.lastInteraction) }}</span></div>
            <div class="row"><span class="label">Nguồn:</span><span>{{ candidate.source }}</span></div>
          </a-card>
        </a-col>
      </a-row>

      <a-card title="Kỹ năng" size="small" class="mt-4">
        <a-space wrap>
          <a-tag v-for="skill in candidate.topSkills" :key="skill">{{ skill }}</a-tag>
        </a-space>
      </a-card>
    </div>
  </a-modal>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

interface Props {
  visible: boolean
  candidateId: string
}

interface Emits {
  (e: 'update:visible', value: boolean): void
  (e: 'success'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const loading = ref(false)
const candidate = ref<any>(null)

const mockCandidate = {
  id: '1',
  fullName: 'Nguyễn Văn A',
  preferredPosition: 'Frontend Developer',
  avatar: '',
  email: 'a.nguyen@example.com',
  phone: '0901 234 567',
  location: 'Hà Nội',
  potentialLevel: 'high',
  status: 'active',
  topSkills: ['Vue', 'TypeScript', 'CSS'],
  rating: 4,
  lastInteraction: new Date(),
  source: 'LinkedIn'
}

const fetchCandidate = async () => {
  loading.value = true
  try {
    await new Promise(r => setTimeout(r, 600))
    candidate.value = mockCandidate
  } finally {
    loading.value = false
  }
}

const getPotentialLevelColor = (level: string) => ({ high: 'green', medium: 'orange', low: 'red' } as Record<string,string>)[level] || 'default'
const getPotentialLevelText = (level: string) => ({ high: 'Tiềm năng cao', medium: 'Tiềm năng trung bình', low: 'Tiềm năng thấp' } as Record<string,string>)[level] || level
const getStatusColor = (status: string) => ({ active: 'green', passive: 'orange', not_interested: 'red' } as Record<string,string>)[status] || 'default'
const getStatusText = (status: string) => ({ active: 'Đang hoạt động', passive: 'Thụ động', not_interested: 'Không quan tâm' } as Record<string,string>)[status] || status
const formatDate = (date: Date) => new Date(date).toLocaleDateString('vi-VN')

watch(() => props.visible, (v) => { if (v && props.candidateId) fetchCandidate() })
</script>

<style scoped>
.loading-container{display:flex;justify-content:center;align-items:center;height:200px}
.header{display:flex;align-items:center;gap:16px}
.info{display:flex;flex-direction:column}
.name{margin:0}
.meta{display:flex;align-items:center;gap:8px}
.row{display:flex;justify-content:space-between;margin-bottom:8px}
.label{color:#8c8c8c}
.mt-4{margin-top:16px}
</style>

