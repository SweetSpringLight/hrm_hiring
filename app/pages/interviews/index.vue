<template>
  <div class="interview-schedule">
    <!-- Header -->
    <div class="page-header">
      <div class="header-content">
        <div class="header-left">
          <h1 class="page-title">Lịch phỏng vấn</h1>
        </div>
        <div class="header-right">
          <a-space>
            <a-space>
                <a-radio-group v-model:value="viewMode" button-style="solid" class="view-buttons">
                    <a-radio-button value="calendar">Lịch</a-radio-button>
                    <a-radio-button value="list">Danh sách</a-radio-button>
                </a-radio-group>
            </a-space>
            <a-checkbox v-model:checked="showMySchedules">Lịch tôi tạo</a-checkbox>
            <a-button @click="showFilterModal = true">Bộ lọc</a-button>
            <a-button type="primary" @click="showScheduleModal = true">
              <template #icon>
                <PlusOutlined />
              </template>
              Thêm lịch
            </a-button>
          </a-space>
        </div>
      </div>
    </div>

    <!-- Calendar View -->
    <div v-if="viewMode === 'calendar'" class="calendar-view">
      <div class="calendar-container">
        <!-- Calendar Header -->
        <div class="calendar-header">
          <div class="calendar-title">
            <div class="calendar-navigation">
              <a-button @click="previousMonth" class="nav-button">
                <LeftOutlined />
              </a-button>
              <span class="current-month">{{ currentMonth }}</span>
              <a-button @click="nextMonth" class="nav-button">
                <RightOutlined />
              </a-button>
              <a-button @click="goToToday" class="nav-button today-btn">
                Hôm nay
              </a-button>
            </div>
          </div>
          <div class="calendar-view-controls">
            <a-radio-group v-model:value="calendarView" button-style="solid" class="view-buttons">
              <a-radio-button value="month">Tháng</a-radio-button>
              <a-radio-button value="week">Tuần</a-radio-button>
              <a-radio-button value="day">Ngày</a-radio-button>
            </a-radio-group>
          </div>
        </div>

        <!-- Calendar Grid -->
        <div class="calendar-grid">
          <!-- Days of week header -->
          <div class="calendar-weekdays">
            <div v-for="day in weekDays" :key="day" class="weekday">
              {{ day }}
            </div>
          </div>

          <!-- Calendar days -->
          <div class="calendar-days">
            <div
              v-for="day in calendarDays"
              :key="day.key"
              class="calendar-day"
              :class="{
                'is-today': day.isToday,
                'is-current-month': day.isCurrentMonth,
                'is-selected': day.isSelected,
                'has-events': day.events.length > 0
              }"
              @click="selectDate(day)"
            >
              <div class="day-number">{{ day.day }}</div>
              <div class="day-events" :class="{ 'has-many-events': day.events.length > 2 }">
                <div
                  v-for="event in day.events.slice(0, 2)"
                  :key="event.id"
                  class="day-event"
                  :class="`status-${event.status}`"
                  @click.stop="viewEvent(event)"
                >
                  <div class="event-time">{{ formatTime(event.scheduledTime) }}</div>
                  <div class="event-title">{{ event.candidateName }}</div>
                </div>
                <div v-if="day.events.length > 2" class="more-events" @click.stop="viewAllEvents(day)">
                  <div class="more-events-text">
                    +{{ day.events.length - 2 }} lịch hẹn
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Event Details Modal -->
      <div v-if="selectedEvent" class="event-modal" @click="closeEventModal">
        <div class="event-modal-content" @click.stop>
          <div class="event-modal-header">
            <div class="event-date">
              <CalendarOutlined />
              <span>{{ formatEventDate(selectedEvent.scheduledDate) }}</span>
            </div>
            <a-button type="text" @click="closeEventModal">
              <CloseOutlined />
            </a-button>
          </div>
          <div class="event-modal-body">
            <div class="event-title">
              Lịch phỏng vấn {{ selectedEvent.candidateName }}
            </div>
            <div class="event-details">
              <div class="event-time">
                <ClockCircleOutlined />
                {{ formatTime(selectedEvent.scheduledTime) }}
              </div>
              <div class="event-position">
                <UserOutlined />
                {{ selectedEvent.position }}
              </div>
              <div class="event-interviewers">
                <TeamOutlined />
                {{ getInterviewerNames(selectedEvent.interviewers) }}
              </div>
            </div>
            <div class="event-actions">
              <a-button type="link" @click="viewInterview(selectedEvent.id)">
                Xem chi tiết >>
              </a-button>
              <a-button type="primary" @click="showScheduleModal = true">
                <template #icon>
                  <PlusOutlined />
                </template>
                + Thêm lịch
              </a-button>
            </div>
          </div>
        </div>
      </div>

      <!-- All Events Modal for a specific day -->
      <div v-if="selectedDayEvents" class="all-events-modal" @click="closeAllEventsModal">
        <div class="all-events-modal-content" @click.stop>
          <div class="all-events-modal-header">
            <div class="all-events-date">
              <CalendarOutlined />
              <span>{{ formatEventDate(selectedDayEvents.date) }}</span>
            </div>
            <a-button type="text" @click="closeAllEventsModal">
              <CloseOutlined />
            </a-button>
          </div>
          <div class="all-events-modal-body">
            <div class="all-events-title">
              {{ selectedDayEvents.events.length }} cuộc phỏng vấn
            </div>
            <div class="all-events-list">
              <div
                v-for="event in selectedDayEvents.events"
                :key="event.id"
                class="all-event-item"
                :class="`status-${event.status}`"
                @click="viewEvent(event)"
              >
                <div class="all-event-time">{{ formatTime(event.scheduledTime) }}</div>
                <div class="all-event-details">
                  <div class="all-event-candidate">{{ event.candidateName }}</div>
                  <div class="all-event-position">{{ event.position }}</div>
                  <div class="all-event-interviewers">{{ getInterviewerNames(event.interviewers) }}</div>
                </div>
                <div class="all-event-status">
                  <a-tag :color="getStatusColor(event.status)" size="small">
                    {{ getStatusText(event.status) }}
                  </a-tag>
                </div>
              </div>
            </div>
            <div class="all-events-actions">
              <a-button type="primary" @click="showScheduleModal = true">
                <template #icon>
                  <PlusOutlined />
                </template>
                + Thêm lịch cho ngày này
              </a-button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- List View -->
    <div v-else class="list-view">
      <a-card class="table-card">
        <template #title>
          <div class="table-header">
            <span>Danh sách phỏng vấn ({{ filteredInterviews.length }})</span>
          </div>
        </template>

        <a-table
          :columns="columns"
          :data-source="paginatedInterviews"
          :loading="loading"
          :pagination="paginationConfig"
          :row-selection="rowSelection"
          row-key="id"
          @change="handleTableChange"
        >
          <template #bodyCell="{ column, record }">
            <template v-if="column.key === 'candidate'">
              <div class="candidate-info">
                <a-avatar :size="32" :src="record.candidateAvatar">
                  {{ record.candidateName.charAt(0) }}
                </a-avatar>
                <div class="candidate-details">
                  <div class="candidate-name">{{ record.candidateName }}</div>
                  <div class="candidate-position">{{ record.position }}</div>
                </div>
              </div>
            </template>

            <template v-if="column.key === 'scheduledTime'">
              <div class="time-info">
                <div class="date">{{ formatDate(record.scheduledDate) }}</div>
                <div class="time">{{ formatTime(record.scheduledTime) }}</div>
              </div>
            </template>

            <template v-if="column.key === 'interviewers'">
              <a-space wrap>
                <a-tag v-for="interviewer in record.interviewers" :key="interviewer.id">
                  {{ interviewer.name }}
                </a-tag>
              </a-space>
            </template>

            <template v-if="column.key === 'status'">
              <a-tag :color="getStatusColor(record.status)">
                {{ getStatusText(record.status) }}
              </a-tag>
            </template>

            <template v-if="column.key === 'actions'">
              <a-space>
                <a-button type="link" size="small" @click="viewInterview(record.id)">
                  <EyeOutlined />
                </a-button>
                <a-button type="link" size="small" @click="editInterview(record.id)">
                  <EditOutlined />
                </a-button>
                <a-button type="link" size="small" @click="rescheduleInterview(record.id)">
                  <ClockCircleOutlined />
                </a-button>
                <a-button type="link" size="small" danger @click="cancelInterview(record.id)">
                  <CloseOutlined />
                </a-button>
              </a-space>
            </template>
          </template>
        </a-table>
      </a-card>
    </div>

    <!-- Schedule Interview Modal -->
    <ScheduleInterviewModal
      v-model:visible="showScheduleModal"
      @success="handleScheduleSuccess"
    />

    <!-- View Interview Modal -->
    <ViewInterviewModal
      v-model:visible="showViewModal"
      :interview-id="selectedInterviewId"
      @success="handleViewSuccess"
    />

    <!-- Reschedule Modal -->
    <RescheduleModal
      v-model:visible="showRescheduleModal"
      :interview-id="selectedInterviewId"
      @success="handleRescheduleSuccess"
    />
  </div>
</template>

<script setup lang="ts">
import {
  PlusOutlined,
  CalendarOutlined,
  LeftOutlined,
  RightOutlined,
  ReloadOutlined,
  EyeOutlined,
  EditOutlined,
  ClockCircleOutlined,
  CloseOutlined,
  UserOutlined,
  TeamOutlined
} from '@ant-design/icons-vue'
import { Modal, message } from 'ant-design-vue'
import { useInterviewScheduleStore } from '../../../stores/interview-schedule.store'
import dayjs from 'dayjs'

// Vue imports
import { ref, computed, onMounted } from 'vue'

// Modal components - using defineAsyncComponent for better performance
import { defineAsyncComponent } from 'vue'

const ScheduleInterviewModal = defineAsyncComponent(() => import('../../../components/ScheduleInterviewModal.vue'))
const ViewInterviewModal = defineAsyncComponent(() => import('../../../components/ViewInterviewModal.vue'))
const RescheduleModal = defineAsyncComponent(() => import('../../../components/RescheduleModal.vue'))

const interviewStore = useInterviewScheduleStore()

// Reactive data
const viewMode = ref<'calendar' | 'list'>('calendar')
const showScheduleModal = ref(false)
const showViewModal = ref(false)
const showRescheduleModal = ref(false)
const showFilterModal = ref(false)
const selectedInterviewId = ref('')
const searchQuery = ref('')
const calendarValue = ref(dayjs('2024-01-01').startOf('month'))
const calendarView = ref('month')
const showMySchedules = ref(false)
const selectedEvent = ref<any>(null)
const selectedDate = ref<dayjs.Dayjs | null>(null)
const selectedDayEvents = ref<any>(null)

// Calendar data
const weekDays = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'Chủ nhật']

// Filters
const filters = ref({
  status: [] as string[],
  interviewer: [] as string[],
  dateRange: undefined as [dayjs.Dayjs, dayjs.Dayjs] | undefined
})

// Fake data for interviews
const mockInterviews = ref([
  {
    id: '1',
    candidateName: 'Lê Quốc Mai Linh',
    position: 'Frontend Developer',
    scheduledDate: '2024-01-15',
    scheduledTime: '09:00 - 10:00',
    status: 'scheduled',
    interviewers: [{ id: '1', name: 'John Doe' }]
  },
  {
    id: '2',
    candidateName: 'Nguyễn Văn A',
    position: 'Backend Developer',
    scheduledDate: '2024-01-16',
    scheduledTime: '14:00 - 15:00',
    status: 'scheduled',
    interviewers: [{ id: '2', name: 'Jane Smith' }]
  },
  {
    id: '3',
    candidateName: 'Trần Thị B',
    position: 'Full-stack Developer',
    scheduledDate: '2024-01-17',
    scheduledTime: '07:00 - 08:00',
    status: 'scheduled',
    interviewers: [{ id: '1', name: 'John Doe' }]
  },
  {
    id: '4',
    candidateName: 'Phạm Văn C',
    position: 'UI/UX Designer',
    scheduledDate: '2024-01-18',
    scheduledTime: '10:00 - 11:00',
    status: 'scheduled',
    interviewers: [{ id: '3', name: 'Mike Wilson' }]
  },
  {
    id: '5',
    candidateName: 'Hoàng Thị D',
    position: 'DevOps Engineer',
    scheduledDate: '2024-01-19',
    scheduledTime: '15:00 - 16:00',
    status: 'completed',
    interviewers: [{ id: '1', name: 'John Doe' }, { id: '2', name: 'Jane Smith' }]
  },
  {
    id: '6',
    candidateName: 'Vũ Văn E',
    position: 'QA Engineer',
    scheduledDate: '2024-01-20',
    scheduledTime: '11:00 - 12:00',
    status: 'cancelled',
    interviewers: [{ id: '2', name: 'Jane Smith' }]
  },
  {
    id: '7',
    candidateName: 'Ngô Thị F',
    position: 'Product Manager',
    scheduledDate: '2024-01-21',
    scheduledTime: '13:00 - 14:00',
    status: 'scheduled',
    interviewers: [{ id: '1', name: 'John Doe' }, { id: '3', name: 'Mike Wilson' }]
  },
  {
    id: '8',
    candidateName: 'Đỗ Văn G',
    position: 'Data Analyst',
    scheduledDate: '2024-01-22',
    scheduledTime: '16:00 - 17:00',
    status: 'rescheduled',
    interviewers: [{ id: '2', name: 'Jane Smith' }]
  },
  {
    id: '9',
    candidateName: 'Lê Thị H',
    position: 'Marketing Manager',
    scheduledDate: '2024-01-23',
    scheduledTime: '11:00 - 12:00',
    status: 'scheduled',
    interviewers: [{ id: '3', name: 'Mike Wilson' }]
  },
  {
    id: '10',
    candidateName: 'Phan Văn I',
    position: 'Sales Executive',
    scheduledDate: '2024-01-24',
    scheduledTime: '14:00 - 15:00',
    status: 'scheduled',
    interviewers: [{ id: '1', name: 'John Doe' }]
  },
  {
    id: '11',
    candidateName: 'Bùi Thị K',
    position: 'HR Specialist',
    scheduledDate: '2024-01-25',
    scheduledTime: '16:00 - 17:00',
    status: 'scheduled',
    interviewers: [{ id: '2', name: 'Jane Smith' }]
  },
  {
    id: '12',
    candidateName: 'Võ Văn L',
    position: 'Finance Analyst',
    scheduledDate: '2024-01-26',
    scheduledTime: '10:00 - 11:00',
    status: 'scheduled',
    interviewers: [{ id: '3', name: 'Mike Wilson' }]
  },
  {
    id: '13',
    candidateName: 'Đinh Thị M',
    position: 'Content Writer',
    scheduledDate: '2024-01-27',
    scheduledTime: '15:00 - 16:00',
    status: 'scheduled',
    interviewers: [{ id: '1', name: 'John Doe' }]
  },
  {
    id: '14',
    candidateName: 'Trương Văn N',
    position: 'System Admin',
    scheduledDate: '2024-01-28',
    scheduledTime: '17:00 - 18:00',
    status: 'scheduled',
    interviewers: [{ id: '2', name: 'Jane Smith' }]
  }
])

// Use mock data for calendar
const interviews = computed(() => mockInterviews.value)
const filteredInterviews = computed(() => mockInterviews.value)
const loading = ref(false)
const pagination = ref({
  current: 1,
  pageSize: 10,
  total: mockInterviews.value.length
})

const currentMonth = computed(() => {
  return calendarValue.value.format('MMMM YYYY')
})

// Calendar days computation
const calendarDays = computed(() => {
  const startOfMonth = calendarValue.value.startOf('month')
  const endOfMonth = calendarValue.value.endOf('month')
  const startOfWeek = startOfMonth.startOf('week')
  const endOfWeek = endOfMonth.endOf('week')

  const days = []
  let current = startOfWeek

  while (current.isBefore(endOfWeek) || current.isSame(endOfWeek, 'day')) {
    const dayEvents = getInterviewsForDate(current)
    const isToday = current.isSame(dayjs('2024-01-01'), 'day')
    const isCurrentMonth = current.isSame(calendarValue.value, 'month')
    const isSelected = selectedDate.value ? current.isSame(selectedDate.value, 'day') : false

    days.push({
      key: current.format('YYYY-MM-DD'),
      day: current.date(),
      date: current,
      isToday,
      isCurrentMonth,
      isSelected,
      events: dayEvents
    })

    current = current.add(1, 'day')
  }

  return days
})

const paginatedInterviews = computed(() => {
  const start = (pagination.value.current - 1) * pagination.value.pageSize
  const end = start + pagination.value.pageSize
  return filteredInterviews.value.slice(start, end)
})

const paginationConfig = computed(() => ({
  current: pagination.value.current,
  pageSize: pagination.value.pageSize,
  total: pagination.value.total,
  showSizeChanger: true,
  showQuickJumper: true,
  showTotal: (total: number, range: [number, number]) =>
    `${range[0]}-${range[1]} của ${total} cuộc phỏng vấn`
}))

// Table columns
const columns = [
  {
    title: 'Ứng viên',
    key: 'candidate',
    sorter: true
  },
  {
    title: 'Thời gian',
    key: 'scheduledTime',
    sorter: true,
    width: 150
  },
  {
    title: 'Người phỏng vấn',
    key: 'interviewers',
    width: 200
  },
  {
    title: 'Loại phỏng vấn',
    key: 'type',
    width: 120
  },
  {
    title: 'Trạng thái',
    key: 'status',
    width: 120,
    filters: [
      { text: 'Đã lên lịch', value: 'scheduled' },
      { text: 'Hoàn thành', value: 'completed' },
      { text: 'Đã hủy', value: 'cancelled' },
      { text: 'Đã dời lịch', value: 'rescheduled' }
    ]
  },
  {
    title: 'Thao tác',
    key: 'actions',
    width: 150,
    align: 'center' as const
  }
]

// Row selection
const rowSelection = {
  selectedRowKeys: [],
  onChange: (selectedRowKeys: any[], selectedRows: any[]) => {
    // Handle bulk selection
    console.log('Selected rows:', selectedRowKeys, selectedRows)
  }
}

// Methods
const handleSearch = () => {
  // Handle search functionality
  console.log('Search query:', searchQuery.value)
}

const handleFilterChange = () => {
  // Handle filter changes
  console.log('Filters changed:', filters.value)
}

const handleTableChange = (paginationData: any, filtersData: any, sorter: any) => {
  pagination.value = {
    current: paginationData.current,
    pageSize: paginationData.pageSize,
    total: pagination.value.total
  }

  if (sorter.field) {
    // Handle sorting
    console.log('Sort by:', sorter.field, sorter.order)
  }
}

const previousMonth = () => {
  calendarValue.value = calendarValue.value.subtract(1, 'month')
}

const nextMonth = () => {
  calendarValue.value = calendarValue.value.add(1, 'month')
}

const goToToday = () => {
  calendarValue.value = dayjs('2024-01-01')
}

const selectDate = (day: any) => {
  selectedDate.value = day.date
  if (day.events.length > 0) {
    selectedEvent.value = day.events[0]
  } else {
    selectedEvent.value = null
  }
}

const viewEvent = (event: any) => {
  selectedEvent.value = event
}

const closeEventModal = () => {
  selectedEvent.value = null
}

const viewAllEvents = (day: any) => {
  selectedDayEvents.value = {
    date: day.date.format('YYYY-MM-DD'),
    events: day.events
  }
}

const closeAllEventsModal = () => {
  selectedDayEvents.value = null
}

const getInterviewsForDate = (date: any) => {
  const dayEvents = interviews.value.filter(interview =>
    dayjs(interview.scheduledDate).isSame(date, 'day')
  )
  return dayEvents
}

const formatEventDate = (date: string) => {
  return dayjs(date).format('DD/MM/YYYY')
}

const getInterviewerNames = (interviewers: any[]) => {
  return interviewers.map(i => i.name).join(', ')
}

const viewInterview = (id: string) => {
  selectedInterviewId.value = id
  showViewModal.value = true
}

const editInterview = (id: string) => {
  // TODO: Implement edit functionality
  console.log('Edit interview:', id)
}

const rescheduleInterview = (id: string) => {
  selectedInterviewId.value = id
  showRescheduleModal.value = true
}

const cancelInterview = (id: string) => {
  Modal.confirm({
    title: 'Xác nhận hủy',
    content: 'Bạn có chắc chắn muốn hủy cuộc phỏng vấn này?',
    okText: 'Hủy',
    okType: 'danger',
    cancelText: 'Đóng',
    onOk: () => {
      // Handle cancel interview
      console.log('Cancel interview:', id)
    }
  })
}

const exportSchedule = () => {
  // Handle export schedule
  console.log('Export schedule')
}

const refreshData = () => {
  // Handle refresh data
  console.log('Refresh data')
}

const handleScheduleSuccess = () => {
  showScheduleModal.value = false
  // Handle schedule success
  console.log('Schedule success')
}

const handleViewSuccess = () => {
  showViewModal.value = false
  // Handle view success
  console.log('View success')
}

const handleRescheduleSuccess = () => {
  showRescheduleModal.value = false
  // Handle reschedule success
  console.log('Reschedule success')
}

// Utility functions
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

const formatDate = (date: string) => {
  return dayjs(date).format('DD/MM/YYYY')
}

const formatTime = (time: string) => {
  return time
}

// Lifecycle
onMounted(() => {
  // interviewStore.fetchInterviews()
})

// Set page title
useHead({
  title: 'Lịch phỏng vấn - HR Management System'
})
</script>

<style scoped>
.interview-schedule {
  padding: 0;
  /* min-height: 100vh; */
}

.page-header {
  background: white;
  padding: 16px;
  margin-bottom: 0;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.page-title {
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 4px;
  margin-top: 0;
  color: #262626;
}

.header-left .view-toggle {
  display: flex;
  gap: 8px;
  align-items: center;
}

.filter-card {
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin: 24px;
}

.calendar-view {
  position: relative;
  margin-top: 24px;
}

.calendar-container {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.calendar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid #f0f0f0;
  /* background: #fafafa; */
}

.calendar-title h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  color: #262626;
}

.calendar-navigation {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 8px;
}

.nav-button {
  border: 1px solid #d9d9d9;
  background: white;
  color: #595959;
}

.nav-button:hover {
  border-color: #40a9ff;
  color: #40a9ff;
}

.today-btn {
  background: #1890ff;
  border-color: #1890ff;
  color: white;
  margin-left: 8px;
}

.today-btn:hover {
  background: #40a9ff;
  border-color: #40a9ff;
  color: white;
}

.current-month {
  font-size: 16px;
  font-weight: 500;
  min-width: 150px;
  text-align: center;
  color: #262626;
}

.calendar-view-controls {
  display: flex;
  align-items: center;
}

.view-buttons {
  margin-left: 16px;
}

/* Calendar Grid */
.calendar-grid {
  display: flex;
  flex-direction: column;
}

.calendar-weekdays {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  background: #fafafa;
  border-bottom: 1px solid #f0f0f0;
}

.weekday {
  padding: 12px 8px;
  text-align: center;
  font-weight: 500;
  color: #595959;
  font-size: 14px;
  border-right: 1px solid #f0f0f0;
}

.weekday:last-child {
  border-right: none;
}

.calendar-days {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  min-height: 600px;
}

.calendar-day {
  border-right: 1px solid #f0f0f0;
  border-bottom: 1px solid #f0f0f0;
  padding: 8px;
  min-height: 100px;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
  background: white;
}

.calendar-day:last-child {
  border-right: none;
}

.calendar-day:hover {
  background: #f8f9fa;
}

.calendar-day.is-today {
  background: #e6f7ff;
  border: 2px solid #1890ff;
}

.calendar-day.is-today .day-number {
  background: #1890ff;
  color: white;
  border-radius: 50%;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
}

.calendar-day.is-selected {
  background: #f0f9ff;
  border: 2px solid #10b981;
}

.calendar-day.is-current-month {
  color: #262626;
}

.calendar-day:not(.is-current-month) {
  color: #bfbfbf;
  background: #fafafa;
}

.day-number {
  font-weight: 500;
  margin-bottom: 4px;
  font-size: 14px;
}

.day-events {
  display: flex;
  flex-direction: column;
  gap: 2px;
  overflow: hidden;
}

.day-event {
  background: #f0f9ff;
  border-radius: 4px;
  padding: 4px 6px;
  cursor: pointer;
  font-size: 11px;
  border-left: 3px solid #10b981;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.day-event:hover {
  background: #e6f7ff;
  transform: translateX(2px);
}

.day-event.status-scheduled {
  background: #f0f9ff;
  border-left: 3px solid #10b981;
}

.day-event.status-completed {
  background: #f0fdf4;
  border-left: 3px solid #22c55e;
}

.day-event.status-cancelled {
  background: #fef2f2;
  border-left: 3px solid #ef4444;
}

.event-time {
  font-weight: 500;
  color: #10b981;
  font-size: 10px;
  margin-bottom: 2px;
}

.event-title {
  font-weight: 500;
  font-size: 11px;
  color: #1f2937;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.more-events {
  font-size: 10px;
  color: #6b7280;
  text-align: center;
  padding: 4px 6px;
  background: #f5f5f5;
  border-radius: 4px;
  margin-top: 2px;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border: 1px solid #e5e7eb;
}

.more-events:hover {
  background: #e5e7eb;
  color: #374151;
  transform: translateX(2px);
}

.more-events-text {
  font-weight: 500;
}

.more-events-icon {
  font-size: 12px;
  font-weight: bold;
}

/* Event Modal */
.event-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.event-modal-content {
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  max-width: 400px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
}

.event-modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid #f0f0f0;
  background: #fafafa;
}

.event-date {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 500;
  color: #374151;
}

.event-modal-body {
  padding: 20px;
}

.event-modal-body .event-title {
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 16px;
}

.event-details {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 20px;
}

.event-details > div {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #6b7280;
  font-size: 14px;
}

.event-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* All Events Modal */
.all-events-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1001;
}

.all-events-modal-content {
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  max-width: 600px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
}

.all-events-modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid #f0f0f0;
  background: #fafafa;
}

.all-events-date {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 500;
  color: #374151;
}

.all-events-modal-body {
  padding: 20px;
}

.all-events-title {
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 16px;
}

.all-events-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 20px;
}

.all-event-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 1px solid #e5e7eb;
}

.all-event-item:hover {
  background: #f8f9fa;
  transform: translateX(4px);
}

.all-event-item.status-scheduled {
  border-left: 4px solid #10b981;
  background: #f0f9ff;
}

.all-event-item.status-completed {
  border-left: 4px solid #22c55e;
  background: #f0fdf4;
}

.all-event-item.status-cancelled {
  border-left: 4px solid #ef4444;
  background: #fef2f2;
}

.all-event-item.status-rescheduled {
  border-left: 4px solid #f59e0b;
  background: #fffbeb;
}

.all-event-time {
  font-weight: 600;
  color: #10b981;
  font-size: 14px;
  min-width: 80px;
}

.all-event-details {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.all-event-candidate {
  font-weight: 500;
  color: #1f2937;
  font-size: 14px;
}

.all-event-position {
  color: #6b7280;
  font-size: 12px;
}

.all-event-interviewers {
  color: #9ca3af;
  font-size: 11px;
}

.all-event-status {
  display: flex;
  align-items: center;
}

.all-events-actions {
  display: flex;
  justify-content: center;
  padding-top: 16px;
  border-top: 1px solid #f0f0f0;
}

.table-card {
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-top: 16px;
}
.table-card :deep(.ant-card-body) {
  padding: 16px;
}
.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.candidate-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.candidate-details {
  display: flex;
  flex-direction: column;
}

.candidate-name {
  font-weight: 500;
  color: #262626;
}

.candidate-position {
  font-size: 12px;
  color: #8c8c8c;
}

.time-info {
  display: flex;
  flex-direction: column;
}

.date {
  font-weight: 500;
  color: #262626;
}

.time {
  font-size: 12px;
  color: #8c8c8c;
}

/* Calendar cell highlighting */
:deep(.ant-picker-calendar-date-content) {
  position: relative;
}

:deep(.ant-picker-calendar-date-today .ant-picker-calendar-date-content) {
  background: #f0f9ff;
  border: 2px solid #10b981;
  border-radius: 4px;
}

:deep(.ant-picker-calendar-date-selected .ant-picker-calendar-date-content) {
  background: #f0f9ff;
  border: 2px solid #10b981;
  border-radius: 4px;
}

/* Responsive */
@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    gap: 16px;
  }

  .header-right {
    width: 100%;
  }

  .calendar-header {
    flex-direction: column;
    gap: 12px;
    align-items: flex-start;
    padding: 16px;
  }

  .calendar-navigation {
    margin-top: 0;
  }

  .calendar-view-controls {
    width: 100%;
    justify-content: center;
  }

  .view-buttons {
    margin-left: 0;
  }

  .table-header {
    flex-direction: column;
    gap: 12px;
    align-items: flex-start;
  }

  .calendar-view {
    margin: 12px;
  }

  .calendar-days {
    min-height: 400px;
  }

  .calendar-day {
    min-height: 70px;
    padding: 4px;
  }

  .day-event {
    font-size: 10px;
    padding: 2px 4px;
  }

  .event-time {
    font-size: 9px;
  }

  .event-title {
    font-size: 10px;
  }

  .event-modal-content {
    width: 95%;
    margin: 20px;
  }

  .table-card {
    margin: 12px;
  }
}

@media (max-width: 480px) {
  .calendar-days {
    min-height: 300px;
  }

  .calendar-day {
    min-height: 50px;
    padding: 2px;
  }

  .day-number {
    font-size: 12px;
  }

  .day-event {
    font-size: 9px;
    padding: 1px 2px;
  }

  .more-events {
    font-size: 8px;
  }
}
</style>
