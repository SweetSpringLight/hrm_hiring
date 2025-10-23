<template>
  <div class="history-timeline">
    <div class="timeline-filters">
      <a-space>
        <a-select
          v-model:value="selectedFilter"
          placeholder="Lọc theo loại"
          style="width: 200px"
          allow-clear
        >
          <a-select-option value="all">Tất cả</a-select-option>
          <a-select-option value="status_change">Thay đổi trạng thái</a-select-option>
          <a-select-option value="stage_change">Chuyển vòng</a-select-option>
          <a-select-option value="email_sent">Email gửi</a-select-option>
          <a-select-option value="interview_scheduled">Đặt lịch phỏng vấn</a-select-option>
          <a-select-option value="evaluation_added">Thêm đánh giá</a-select-option>
        </a-select>
        <a-range-picker
          v-model:value="dateRange"
          placeholder="Chọn khoảng thời gian"
        />
      </a-space>
    </div>

    <a-timeline>
      <a-timeline-item
        v-for="activity in filteredActivities"
        :key="activity.id"
        :color="activity.color"
      >
        <div class="activity-item">
          <div class="activity-header">
            <div class="activity-title">
              <component :is="getActivityIcon(activity.type)" />
              {{ activity.title }}
            </div>
            <div class="activity-time">{{ formatDateTime(activity.date) }}</div>
          </div>
          <div class="activity-description">{{ activity.description }}</div>
          <div v-if="activity.details" class="activity-details">
            <a-collapse size="small">
              <a-collapse-panel key="1" header="Chi tiết">
                <pre>{{ JSON.stringify(activity.details, null, 2) }}</pre>
              </a-collapse-panel>
            </a-collapse>
          </div>
        </div>
      </a-timeline-item>
    </a-timeline>

    <div v-if="filteredActivities.length === 0" class="empty-state">
      <a-empty description="Không có hoạt động nào" />
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  UserOutlined,
  MailOutlined,
  CalendarOutlined,
  StarOutlined,
  EditOutlined,
  FileTextOutlined
} from '@ant-design/icons-vue'
import { useDateFormat } from '../composables/useDateFormat'

interface Props {
  candidateId: string
}

const props = defineProps<Props>()
const { formatDateTime } = useDateFormat()

const selectedFilter = ref('all')
const dateRange = ref([])

// Mock data
const activities = ref([
  {
    id: '1',
    type: 'application_received',
    title: 'Nhận đơn ứng tuyển',
    description: 'Ứng viên đã nộp đơn ứng tuyển cho vị trí Frontend Developer',
    date: new Date('2024-01-15T09:00:00'),
    color: 'blue',
    details: {
      position: 'Frontend Developer',
      source: 'LinkedIn',
      department: 'Engineering'
    }
  },
  {
    id: '2',
    type: 'status_change',
    title: 'Thay đổi trạng thái',
    description: 'Trạng thái đã được thay đổi từ "Đã nộp" thành "Đang xem xét"',
    date: new Date('2024-01-16T10:30:00'),
    color: 'orange',
    details: {
      from: 'applied',
      to: 'under_review',
      changedBy: 'HR Manager'
    }
  },
  {
    id: '3',
    type: 'email_sent',
    title: 'Email xác nhận đã gửi',
    description: 'Đã gửi email xác nhận nhận đơn ứng tuyển',
    date: new Date('2024-01-16T11:00:00'),
    color: 'green',
    details: {
      template: 'application_confirmation',
      recipient: 'nguyenvana@email.com'
    }
  },
  {
    id: '4',
    type: 'interview_scheduled',
    title: 'Đặt lịch phỏng vấn',
    description: 'Đã đặt lịch phỏng vấn kỹ thuật vào ngày 25/01/2024',
    date: new Date('2024-01-17T14:00:00'),
    color: 'purple',
    details: {
      interviewType: 'Technical Interview',
      scheduledDate: '2024-01-25T10:00:00',
      interviewer: 'Tech Lead',
      duration: 60
    }
  },
  {
    id: '5',
    type: 'evaluation_added',
    title: 'Thêm đánh giá',
    description: 'Tech Lead đã thêm đánh giá kỹ năng kỹ thuật',
    date: new Date('2024-01-20T16:00:00'),
    color: 'gold',
    details: {
      evaluator: 'Tech Lead',
      category: 'Technical Skills',
      score: 5,
      comments: 'Excellent technical skills'
    }
  }
])

const filteredActivities = computed(() => {
  let filtered = activities.value

  // Filter by type
  if (selectedFilter.value !== 'all') {
    filtered = filtered.filter(activity => activity.type === selectedFilter.value)
  }

  // Filter by date range
  if (dateRange.value && dateRange.value.length === 2) {
    const [startDate, endDate] = dateRange.value
    filtered = filtered.filter(activity => {
      const activityDate = new Date(activity.date)
      return activityDate >= startDate && activityDate <= endDate
    })
  }

  return filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
})

const getActivityIcon = (type: string) => {
  const icons: Record<string, any> = {
    application_received: UserOutlined,
    status_change: EditOutlined,
    stage_change: EditOutlined,
    email_sent: MailOutlined,
    interview_scheduled: CalendarOutlined,
    evaluation_added: StarOutlined,
    document_uploaded: FileTextOutlined
  }
  return icons[type] || UserOutlined
}

// Date formatting function is now imported from composables
</script>

<style scoped>
.history-timeline {
  padding: 0;
}

.timeline-filters {
  margin-bottom: 24px;
  display: flex;
  justify-content: flex-end;
}

.activity-item {
  padding: 16px;
  background: #fafafa;
  border-radius: 6px;
  border: 1px solid #f0f0f0;
}

.activity-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.activity-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 500;
  color: #262626;
}

.activity-time {
  color: #8c8c8c;
  font-size: 12px;
}

.activity-description {
  color: #595959;
  line-height: 1.6;
  margin-bottom: 8px;
}

.activity-details {
  margin-top: 8px;
}

.empty-state {
  text-align: center;
  padding: 40px;
}
</style>
