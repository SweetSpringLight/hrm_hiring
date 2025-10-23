<template>
  <div class="schedule-manager">
    <div class="schedule-header">
      <a-space>
        <a-button type="primary" @click="showScheduleModal = true">
          <CalendarOutlined />
          Đặt lịch mới
        </a-button>
        <a-radio-group v-model:value="viewMode" button-style="solid">
          <a-radio-button value="list">Danh sách</a-radio-button>
          <a-radio-button value="calendar">Lịch</a-radio-button>
        </a-radio-group>
      </a-space>
    </div>

    <!-- List View -->
    <div v-if="viewMode === 'list'" class="schedule-list">
      <a-list
        :data-source="scheduleEvents"
        :loading="loading"
        item-layout="vertical"
      >
        <template #renderItem="{ item }">
          <a-list-item>
            <a-list-item-meta>
              <template #title>
                <div class="event-title">
                  {{ item.title }}
                  <a-tag :color="getStatusColor(item.status)" size="small">
                    {{ getStatusText(item.status) }}
                  </a-tag>
                </div>
              </template>
              <template #description>
                <div class="event-meta">
                  <span><CalendarOutlined /> {{ formatDate(item.startDate) }}</span>
                  <span><ClockCircleOutlined /> {{ formatTime(item.startDate) }} - {{ formatTime(item.endDate) }}</span>
                  <span v-if="item.location"><EnvironmentOutlined /> {{ item.location }}</span>
                </div>
              </template>
            </a-list-item-meta>
            <div class="event-description">
              {{ item.description }}
            </div>
            <div v-if="item.attendees" class="event-attendees">
              <strong>Người tham gia:</strong> {{ item.attendees.join(', ') }}
            </div>
            <template #actions>
              <a @click="editEvent(item)">Chỉnh sửa</a>
              <a @click="rescheduleEvent(item)">Dời lịch</a>
              <a @click="cancelEvent(item)">Hủy</a>
            </template>
          </a-list-item>
        </template>
      </a-list>
    </div>

    <!-- Calendar View -->
    <div v-else class="schedule-calendar">
      <a-calendar v-model:value="selectedDate">
        <template #dateCellRender="{ current }">
          <div class="calendar-events">
            <div
              v-for="event in getEventsForDate(current)"
              :key="event.id"
              class="calendar-event"
              :class="`event-${event.status}`"
              @click="viewEvent(event)"
            >
              {{ event.title }}
            </div>
          </div>
        </template>
      </a-calendar>
    </div>

    <!-- Schedule Modal -->
    <ScheduleModal
      v-model:visible="showScheduleModal"
      :candidate-id="candidateId"
      @success="handleScheduleAdded"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Modal, message } from 'ant-design-vue'
import { CalendarOutlined, ClockCircleOutlined, EnvironmentOutlined } from '@ant-design/icons-vue'
// Modal components will be imported dynamically

interface Props {
  candidateId: string
}

const props = defineProps<Props>()

const loading = ref(false)
const showScheduleModal = ref(false)
const viewMode = ref('list')
const selectedDate = ref(new Date())

// Mock data
const scheduleEvents = ref([
  {
    id: '1',
    title: 'Technical Interview',
    type: 'interview',
    startDate: new Date('2024-01-25T10:00:00'),
    endDate: new Date('2024-01-25T11:00:00'),
    location: 'Meeting Room A',
    attendees: ['Tech Lead', 'HR Manager'],
    status: 'scheduled',
    description: 'Technical skills assessment for Frontend Developer position'
  },
  {
    id: '2',
    title: 'Final Interview',
    type: 'interview',
    startDate: new Date('2024-01-30T14:00:00'),
    endDate: new Date('2024-01-30T15:00:00'),
    location: 'Conference Room B',
    attendees: ['CTO', 'HR Manager'],
    status: 'scheduled',
    description: 'Final interview with CTO'
  }
])

const getEventsForDate = (date: Date) => {
  const dateStr = date.toDateString()
  return scheduleEvents.value.filter(event =>
    event.startDate.toDateString() === dateStr
  )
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

const formatDate = (date: Date) => {
  return new Date(date).toLocaleDateString('vi-VN')
}

const formatTime = (date: Date) => {
  return new Date(date).toLocaleTimeString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

const editEvent = (event: any) => {
  message.info('Chức năng chỉnh sửa sự kiện đang được phát triển')
}

const rescheduleEvent = (event: any) => {
  message.info('Chức năng dời lịch đang được phát triển')
}

const cancelEvent = (event: any) => {
  Modal.confirm({
    title: 'Xác nhận hủy',
    content: 'Bạn có chắc chắn muốn hủy sự kiện này?',
    okType: 'danger',
    onOk: () => {
      message.success('Sự kiện đã được hủy!')
    }
  })
}

const viewEvent = (event: any) => {
  message.info('Xem chi tiết sự kiện: ' + event.title)
}

const handleScheduleAdded = () => {
  showScheduleModal.value = false
  message.success('Đặt lịch thành công!')
}
</script>

<style scoped>
.schedule-manager {
  padding: 0;
}

.schedule-header {
  margin-bottom: 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.schedule-list {
  margin-top: 16px;
}

.event-title {
  display: flex;
  align-items: center;
  gap: 8px;
}

.event-meta {
  display: flex;
  gap: 16px;
  color: #8c8c8c;
  font-size: 12px;
}

.event-meta span {
  display: flex;
  align-items: center;
  gap: 4px;
}

.event-description {
  color: #595959;
  margin: 8px 0;
  line-height: 1.6;
}

.event-attendees {
  color: #595959;
  font-size: 14px;
  margin-top: 8px;
}

.schedule-calendar {
  margin-top: 16px;
}

.calendar-events {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.calendar-event {
  font-size: 10px;
  padding: 1px 4px;
  border-radius: 2px;
  cursor: pointer;
  color: white;
  background: #1890ff;
}

.calendar-event.event-scheduled {
  background: #1890ff;
}

.calendar-event.event-completed {
  background: #52c41a;
}

.calendar-event.event-cancelled {
  background: #ff4d4f;
}

.calendar-event.event-rescheduled {
  background: #fa8c16;
}
</style>
