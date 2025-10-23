<template>
  <div class="dashboard">
    <div class="dashboard-header">
      <h1 class="dashboard-title">Dashboard</h1>
      <p class="dashboard-subtitle">Tổng quan hệ thống quản lý ứng viên</p>
    </div>

    <!-- Stats Cards -->
    <a-row :gutter="[16, 16]" class="list-card">
      <a-col :xs="24" :sm="12" :lg="6">
        <a-card class="stat-card">
          <a-statistic
            title="Tổng ứng viên"
            :value="stats.totalCandidates"
            :value-style="{ color: '#1890ff' }"
          >
            <template #prefix>
              <UserOutlined />
            </template>
          </a-statistic>
        </a-card>
      </a-col>

      <a-col :xs="24" :sm="12" :lg="6">
        <a-card class="stat-card">
          <a-statistic
            title="Đang phỏng vấn"
            :value="stats.interviewing"
            :value-style="{ color: '#52c41a' }"
          >
            <template #prefix>
              <CalendarOutlined />
            </template>
          </a-statistic>
        </a-card>
      </a-col>

      <a-col :xs="24" :sm="12" :lg="6">
        <a-card class="stat-card">
          <a-statistic
            title="Đã tuyển"
            :value="stats.hired"
            :value-style="{ color: '#722ed1' }"
          >
            <template #prefix>
              <CheckCircleOutlined />
            </template>
          </a-statistic>
        </a-card>
      </a-col>

      <a-col :xs="24" :sm="12" :lg="6">
        <a-card class="stat-card">
          <a-statistic
            title="Kho tiềm năng"
            :value="stats.talentPool"
            :value-style="{ color: '#fa8c16' }"
          >
            <template #prefix>
              <TeamOutlined />
            </template>
          </a-statistic>
        </a-card>
      </a-col>
    </a-row>

    <!-- Charts Row -->
    <a-row :gutter="[16, 16]" class="list-card">
      <a-col :xs="24" :lg="12">
        <a-card title="Tỉ lệ chuyển đổi theo giai đoạn" class="chart-card">
          <div class="chart-container">
            <div class="funnel-chart">
              <div class="funnel-stage" v-for="stage in conversionFunnel" :key="stage.stage">
                <div class="stage-bar" :style="{ width: stage.percentage + '%' }">
                  <span class="stage-label">{{ stage.stage }}</span>
                  <span class="stage-value">{{ stage.candidates }} ({{ stage.percentage }}%)</span>
                </div>
              </div>
            </div>
          </div>
        </a-card>
      </a-col>

      <a-col :xs="24" :lg="12">
        <a-card title="Nguồn ứng viên" class="chart-card">
          <div class="chart-container">
            <div class="source-chart">
              <div class="source-item" v-for="source in candidateSources" :key="source.name">
                <div class="source-info">
                  <span class="source-name">{{ source.name }}</span>
                  <span class="source-count">{{ source.count }} ứng viên</span>
                </div>
                <div class="source-bar">
                  <div class="source-fill" :style="{ width: source.percentage + '%' }"></div>
                </div>
                <span class="source-percentage">{{ source.percentage }}%</span>
              </div>
            </div>
          </div>
        </a-card>
      </a-col>
    </a-row>

    <!-- Recent Activities and Upcoming Interviews -->
    <a-row :gutter="[16, 16]" class="list-card" >
      <a-col :xs="24" :lg="12">
        <a-card title="Hoạt động gần đây" class="activity-card">
          <a-list
            :data-source="recentActivities"
            size="small"
          >
            <template #renderItem="{ item }">
              <a-list-item>
                <a-list-item-meta>
                  <template #avatar>
                    <a-avatar :style="{ backgroundColor: item.color }">
                      <component :is="item.icon" />
                    </a-avatar>
                  </template>
                  <template #title>
                    {{ item.title }}
                  </template>
                  <template #description>
                    {{ item.description }}
                  </template>
                </a-list-item-meta>
                <template #actions>
                  <span class="text-gray-500">{{ item.time }}</span>
                </template>
              </a-list-item>
            </template>
          </a-list>
        </a-card>
      </a-col>

      <a-col :xs="24" :lg="12">
        <a-card title="Lịch phỏng vấn sắp tới" class="interview-card">
          <a-list
            :data-source="upcomingInterviews"
            size="small"
          >
            <template #renderItem="{ item }">
              <a-list-item>
                <a-list-item-meta>
                  <template #avatar>
                    <a-avatar>
                      <UserOutlined />
                    </a-avatar>
                  </template>
                  <template #title>
                    {{ item.candidateName }}
                  </template>
                  <template #description>
                    {{ item.position }} - {{ item.interviewer }}
                  </template>
                </a-list-item-meta>
                <template #actions>
                  <a-tag :color="item.statusColor">{{ item.status }}</a-tag>
                  <span class="text-gray-500">{{ item.time }}</span>
                </template>
              </a-list-item>
            </template>
          </a-list>
        </a-card>
      </a-col>
    </a-row>
  </div>
</template>

<script setup lang="ts">
import {
  UserOutlined,
  CalendarOutlined,
  CheckCircleOutlined,
  TeamOutlined,
  PlusOutlined,
  FileTextOutlined,
  MailOutlined
} from '@ant-design/icons-vue'
import { ref } from 'vue'

// Mock data for dashboard
const stats = ref({
  totalCandidates: 1250,
  interviewing: 45,
  hired: 120,
  talentPool: 380
})

const conversionFunnel = ref([
  { stage: 'Ứng tuyển', candidates: 1000, percentage: 100 },
  { stage: 'CV Review', candidates: 800, percentage: 80 },
  { stage: 'Phone Interview', candidates: 400, percentage: 40 },
  { stage: 'Technical Interview', candidates: 200, percentage: 20 },
  { stage: 'Final Interview', candidates: 100, percentage: 10 },
  { stage: 'Đã tuyển', candidates: 50, percentage: 5 }
])

const candidateSources = ref([
  { name: 'LinkedIn', count: 450, percentage: 36 },
  { name: 'Website công ty', count: 300, percentage: 24 },
  { name: 'Giới thiệu nhân viên', count: 200, percentage: 16 },
  { name: 'Job boards', count: 150, percentage: 12 },
  { name: 'Khác', count: 150, percentage: 12 }
])

const recentActivities = ref([
  {
    title: 'Ứng viên mới',
    description: 'Nguyễn Văn A đã nộp đơn cho vị trí Frontend Developer',
    time: '2 phút trước',
    icon: PlusOutlined,
    color: '#1890ff'
  },
  {
    title: 'Phỏng vấn hoàn thành',
    description: 'Trần Thị B đã hoàn thành phỏng vấn kỹ thuật',
    time: '15 phút trước',
    icon: CheckCircleOutlined,
    color: '#52c41a'
  },
  {
    title: 'Email gửi thành công',
    description: 'Email mời phỏng vấn đã được gửi đến 5 ứng viên',
    time: '1 giờ trước',
    icon: MailOutlined,
    color: '#fa8c16'
  },
  {
    title: 'Báo cáo xuất',
    description: 'Báo cáo tháng 1 đã được xuất thành công',
    time: '2 giờ trước',
    icon: FileTextOutlined,
    color: '#722ed1'
  }
])

const upcomingInterviews = ref([
  {
    candidateName: 'Nguyễn Văn A',
    position: 'Frontend Developer',
    interviewer: 'Tech Lead',
    status: 'Scheduled',
    statusColor: 'blue',
    time: '10:00 AM'
  },
  {
    candidateName: 'Trần Thị B',
    position: 'Backend Developer',
    interviewer: 'Senior Developer',
    status: 'Scheduled',
    statusColor: 'blue',
    time: '2:00 PM'
  },
  {
    candidateName: 'Lê Văn C',
    position: 'Full Stack Developer',
    interviewer: 'Tech Lead',
    status: 'Confirmed',
    statusColor: 'green',
    time: '3:30 PM'
  }
])

// Set page title
useHead({
  title: 'Dashboard - HR Management System'
})
</script>

<style scoped>
.list-card {
  margin-bottom: 16px;
}

.dashboard {
  padding: 0;
}

.dashboard-header {
  margin-bottom: 16px;
}

.dashboard-title {
  font-size: 28px;
  font-weight: 600;
  color: #262626;
  margin-top: 0;
  margin-bottom: 4px;
}

.dashboard-subtitle {
  font-size: 16px;
  color: #8c8c8c;
  margin: 0;
}

.stat-card {
  text-align: center;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.chart-card {
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.chart-container {
  height: 300px;
  padding: 16px 0;
}

.funnel-chart {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.funnel-stage {
  position: relative;
  height: 40px;
  background: #f5f5f5;
  border-radius: 4px;
  overflow: hidden;
}

.stage-bar {
  height: 100%;
  background: linear-gradient(90deg, #1890ff, #40a9ff);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  transition: width 0.3s ease;
}

.stage-label {
  color: white;
  font-weight: 500;
  font-size: 14px;
}

.stage-value {
  color: white;
  font-size: 12px;
  background: rgba(255, 255, 255, 0.2);
  padding: 2px 8px;
  border-radius: 12px;
}

.source-chart {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.source-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.source-info {
  display: flex;
  flex-direction: column;
  min-width: 120px;
}

.source-name {
  font-weight: 500;
  color: #262626;
}

.source-count {
  font-size: 12px;
  color: #8c8c8c;
}

.source-bar {
  flex: 1;
  height: 8px;
  background: #f5f5f5;
  border-radius: 4px;
  overflow: hidden;
}

.source-fill {
  height: 100%;
  background: linear-gradient(90deg, #52c41a, #73d13d);
  transition: width 0.3s ease;
}

.source-percentage {
  min-width: 40px;
  text-align: right;
  font-weight: 500;
  color: #262626;
}

.activity-card,
.interview-card {
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

/* Responsive */
@media (max-width: 768px) {
  .dashboard-title {
    font-size: 24px;
  }

  .chart-container {
    height: 250px;
  }

  .source-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }

  .source-bar {
    width: 100%;
  }
}
</style>
