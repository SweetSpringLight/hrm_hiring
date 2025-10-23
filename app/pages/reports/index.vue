<template>
  <div class="admin-reports">
    <!-- Header -->
    <div class="page-header">
      <div class="header-content">
        <div class="header-left">
          <h1 class="page-title">Báo cáo & Phân tích</h1>
          <p class="page-subtitle">Theo dõi hiệu quả tuyển dụng và phân tích dữ liệu</p>
        </div>
        <div class="header-right">
          <a-space>
            <a-range-picker
              v-model:value="dateRange"
              @change="handleDateRangeChange"
            />
            <a-button @click="exportReport">
              <template #icon>
                <ExportOutlined />
              </template>
              Xuất báo cáo
            </a-button>
            <a-button type="primary" @click="refreshData">
              <template #icon>
                <ReloadOutlined />
              </template>
              Làm mới
            </a-button>
          </a-space>
        </div>
      </div>
    </div>

    <!-- KPI Cards -->
    <a-row :gutter="[16, 16]" class="list-card">
      <a-col :xs="24" :sm="12" :lg="6">
        <a-card class="kpi-card">
          <a-statistic
            title="Tổng ứng viên"
            :value="kpis.totalCandidates"
            :value-style="{ color: '#1890ff' }"
          >
            <template #prefix>
              <TeamOutlined />
            </template>
            <template #suffix>
              <span class="kpi-change positive">+12%</span>
            </template>
          </a-statistic>
        </a-card>
      </a-col>

      <a-col :xs="24" :sm="12" :lg="6">
        <a-card class="kpi-card">
          <a-statistic
            title="Tỷ lệ chuyển đổi"
            :value="kpis.conversionRate"
            suffix="%"
            :value-style="{ color: '#52c41a' }"
          >
            <template #prefix>
              <RiseOutlined />
            </template>
            <template #suffix>
              <span class="kpi-change positive">+5.2%</span>
            </template>
          </a-statistic>
        </a-card>
      </a-col>

      <a-col :xs="24" :sm="12" :lg="6">
        <a-card class="kpi-card">
          <a-statistic
            title="Thời gian tuyển dụng TB"
            :value="kpis.avgTimeToHire"
            suffix="ngày"
            :value-style="{ color: '#722ed1' }"
          >
            <template #prefix>
              <ClockCircleOutlined />
            </template>
            <template #suffix>
              <span class="kpi-change negative">-3 ngày</span>
            </template>
          </a-statistic>
        </a-card>
      </a-col>

      <a-col :xs="24" :sm="12" :lg="6">
        <a-card class="kpi-card">
          <a-statistic
            title="Chi phí tuyển dụng TB"
            :value="kpis.avgCostPerHire"
            prefix="₫"
            :value-style="{ color: '#fa8c16' }"
          >
            <template #prefix>
              <DollarOutlined />
            </template>
            <template #suffix>
              <span class="kpi-change positive">-8%</span>
            </template>
          </a-statistic>
        </a-card>
      </a-col>
    </a-row>

    <!-- Charts Row -->
    <a-row :gutter="[16, 16]" class="list-card">
      <a-col :xs="24" :lg="12">
        <a-card title="Tỷ lệ chuyển đổi theo giai đoạn" class="chart-card">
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

    <!-- Detailed Analytics -->
    <a-row :gutter="[16, 16]" class="list-card">
      <a-col :xs="24" :lg="16">
        <a-card title="Xu hướng tuyển dụng" class="chart-card">
          <div class="chart-container">
            <div class="trend-chart">
              <div class="trend-header">
                <a-radio-group v-model:value="trendPeriod" button-style="solid">
                  <a-radio-button value="7d">7 ngày</a-radio-button>
                  <a-radio-button value="30d">30 ngày</a-radio-button>
                  <a-radio-button value="90d">90 ngày</a-radio-button>
                </a-radio-group>
              </div>
              <div class="trend-content">
                <div class="trend-line">
                  <div class="trend-point" v-for="point in trendData" :key="point.date">
                    <div class="point-value">{{ point.applications }}</div>
                    <div class="point-date">{{ point.date }}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </a-card>
      </a-col>

      <a-col :xs="24" :lg="8">
        <a-card title="Top vị trí tuyển dụng" class="chart-card">
          <div class="chart-container">
            <div class="position-list">
              <div class="position-item" v-for="position in topPositions" :key="position.name">
                <div class="position-info">
                  <span class="position-name">{{ position.name }}</span>
                  <span class="position-count">{{ position.count }} ứng viên</span>
                </div>
                <div class="position-bar">
                  <div class="position-fill" :style="{ width: position.percentage + '%' }"></div>
                </div>
                <span class="position-percentage">{{ position.percentage }}%</span>
              </div>
            </div>
          </div>
        </a-card>
      </a-col>
    </a-row>

    <!-- Performance Tables -->
    <a-row :gutter="[16, 16]">
      <a-col :xs="24" :lg="12">
        <a-card title="Hiệu suất theo nguồn" class="table-card">
          <a-table
            :columns="sourceColumns"
            :data-source="sourcePerformance"
            :pagination="false"
            size="small"
          >
            <template #bodyCell="{ column, record }">
              <template v-if="column.key === 'source'">
                <div class="source-cell">
                  <span class="source-icon">{{ getSourceIcon(record.source) }}</span>
                  <span>{{ record.source }}</span>
                </div>
              </template>
              <template v-if="column.key === 'conversionRate'">
                <a-progress :percent="record.conversionRate" :status="getProgressStatus(record.conversionRate)" />
              </template>
              <template v-if="column.key === 'costPerHire'">
                ₫{{ record.costPerHire.toLocaleString() }}
              </template>
            </template>
          </a-table>
        </a-card>
      </a-col>

      <a-col :xs="24" :lg="12">
        <a-card title="Hiệu suất theo phòng ban" class="table-card">
          <a-table
            :columns="departmentColumns"
            :data-source="departmentPerformance"
            :pagination="false"
            size="small"
          >
            <template #bodyCell="{ column, record }">
              <template v-if="column.key === 'department'">
                <div class="department-cell">
                  <span class="department-icon">{{ getDepartmentIcon(record.department) }}</span>
                  <span>{{ record.department }}</span>
                </div>
              </template>
              <template v-if="column.key === 'timeToHire'">
                {{ record.timeToHire }} ngày
              </template>
              <template v-if="column.key === 'satisfaction'">
                <a-rate :value="record.satisfaction" disabled :count="5" />
              </template>
            </template>
          </a-table>
        </a-card>
      </a-col>
    </a-row>

    <!-- Export Modal -->
    <a-modal
      v-model:visible="showExportModal"
      title="Xuất báo cáo"
      @ok="handleExport"
    >
      <a-form layout="vertical">
        <a-form-item label="Loại báo cáo">
          <a-select v-model:value="exportType" placeholder="Chọn loại báo cáo">
            <a-select-option value="summary">Báo cáo tổng hợp</a-select-option>
            <a-select-option value="detailed">Báo cáo chi tiết</a-select-option>
            <a-select-option value="custom">Báo cáo tùy chỉnh</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item label="Định dạng">
          <a-radio-group v-model:value="exportFormat">
            <a-radio value="excel">Excel</a-radio>
            <a-radio value="pdf">PDF</a-radio>
            <a-radio value="csv">CSV</a-radio>
          </a-radio-group>
        </a-form-item>
        <a-form-item label="Khoảng thời gian">
          <a-range-picker v-model:value="exportDateRange" />
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import {
  ExportOutlined,
  ReloadOutlined,
  TeamOutlined,
  RiseOutlined,
  ClockCircleOutlined,
  DollarOutlined
} from '@ant-design/icons-vue'
import { useAdminReportsStore } from '../../../stores/admin-reports.store'
import dayjs from 'dayjs'

const reportsStore = useAdminReportsStore()

// Reactive data
const dateRange = ref([dayjs().subtract(30, 'day'), dayjs()])
const showExportModal = ref(false)
const exportType = ref('summary')
const exportFormat = ref('excel')
const exportDateRange = ref([dayjs().subtract(30, 'day'), dayjs()])
const trendPeriod = ref('30d')

// KPIs
const kpis = ref({
  totalCandidates: 1250,
  conversionRate: 15.8,
  avgTimeToHire: 28,
  avgCostPerHire: 2500000
})

// Conversion funnel data
const conversionFunnel = ref([
  { stage: 'Ứng tuyển', candidates: 1000, percentage: 100 },
  { stage: 'CV Review', candidates: 800, percentage: 80 },
  { stage: 'Phone Interview', candidates: 400, percentage: 40 },
  { stage: 'Technical Interview', candidates: 200, percentage: 20 },
  { stage: 'Final Interview', candidates: 100, percentage: 10 },
  { stage: 'Đã tuyển', candidates: 50, percentage: 5 }
])

// Candidate sources data
const candidateSources = ref([
  { name: 'LinkedIn', count: 450, percentage: 36 },
  { name: 'Website công ty', count: 300, percentage: 24 },
  { name: 'Giới thiệu nhân viên', count: 200, percentage: 16 },
  { name: 'Job boards', count: 150, percentage: 12 },
  { name: 'Khác', count: 150, percentage: 12 }
])

// Trend data
const trendData = ref([
  { date: '01/01', applications: 45 },
  { date: '02/01', applications: 52 },
  { date: '03/01', applications: 38 },
  { date: '04/01', applications: 61 },
  { date: '05/01', applications: 47 },
  { date: '06/01', applications: 55 },
  { date: '07/01', applications: 43 }
])

// Top positions
const topPositions = ref([
  { name: 'Frontend Developer', count: 120, percentage: 25 },
  { name: 'Backend Developer', count: 95, percentage: 20 },
  { name: 'Full Stack Developer', count: 80, percentage: 17 },
  { name: 'UI/UX Designer', count: 65, percentage: 14 },
  { name: 'DevOps Engineer', count: 50, percentage: 10 }
])

// Source performance data
const sourcePerformance = ref([
  { source: 'LinkedIn', candidates: 450, hired: 18, conversionRate: 4.0, costPerHire: 2000000 },
  { source: 'Website', candidates: 300, hired: 15, conversionRate: 5.0, costPerHire: 1500000 },
  { source: 'Referrals', candidates: 200, hired: 12, conversionRate: 6.0, costPerHire: 1000000 },
  { source: 'Job Boards', candidates: 150, hired: 3, conversionRate: 2.0, costPerHire: 3000000 }
])

// Department performance data
const departmentPerformance = ref([
  { department: 'Engineering', positions: 15, hired: 12, timeToHire: 25, satisfaction: 4.5 },
  { department: 'Design', positions: 8, hired: 6, timeToHire: 30, satisfaction: 4.2 },
  { department: 'Marketing', positions: 10, hired: 8, timeToHire: 35, satisfaction: 4.0 },
  { department: 'Sales', positions: 12, hired: 10, timeToHire: 20, satisfaction: 4.3 }
])

// Table columns
const sourceColumns = [
  { title: 'Nguồn', key: 'source' },
  { title: 'Ứng viên', key: 'candidates' },
  { title: 'Đã tuyển', key: 'hired' },
  { title: 'Tỷ lệ chuyển đổi', key: 'conversionRate' },
  { title: 'Chi phí/ứng viên', key: 'costPerHire' }
]

const departmentColumns = [
  { title: 'Phòng ban', key: 'department' },
  { title: 'Vị trí', key: 'positions' },
  { title: 'Đã tuyển', key: 'hired' },
  { title: 'Thời gian TB', key: 'timeToHire' },
  { title: 'Hài lòng', key: 'satisfaction' }
]

// Methods
const handleDateRangeChange = (dates: any) => {
  if (dates) {
    reportsStore.setDateRange(dates)
    refreshData()
  }
}

const exportReport = () => {
  showExportModal.value = true
}

const handleExport = () => {
  reportsStore.exportReport({
    type: exportType.value,
    format: exportFormat.value,
    dateRange: exportDateRange.value
  })
  showExportModal.value = false
}

const refreshData = () => {
  reportsStore.fetchAnalytics()
}

const getSourceIcon = (source: string) => {
  const icons: Record<string, string> = {
    'LinkedIn': '💼',
    'Website': '🌐',
    'Referrals': '👥',
    'Job Boards': '📋'
  }
  return icons[source] || '📊'
}

const getDepartmentIcon = (department: string) => {
  const icons: Record<string, string> = {
    'Engineering': '💻',
    'Design': '🎨',
    'Marketing': '📢',
    'Sales': '💰'
  }
  return icons[department] || '🏢'
}

const getProgressStatus = (value: number) => {
  if (value >= 5) return 'success'
  if (value >= 3) return 'normal'
  return 'exception'
}

// Lifecycle
onMounted(() => {
  reportsStore.fetchAnalytics()
})

// Set page title
useHead({
  title: 'Báo cáo & Phân tích - HR Management System'
})
</script>

<style scoped>
.admin-reports {
  padding: 0;
}

.page-header {
  margin-bottom: 16px;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.page-title {
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 4px;
  margin-top: 0;
  color: #262626;
}

.page-subtitle {
  color: #8c8c8c;
  margin: 0;
}

.kpi-card {
  text-align: center;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.kpi-change {
  font-size: 12px;
  font-weight: 500;
  margin-left: 8px;
}

.kpi-change.positive {
  color: #52c41a;
}

.kpi-change.negative {
  color: #ff4d4f;
}

.chart-card {
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.list-card {
  margin-bottom: 16px;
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

.trend-chart {
  height: 100%;
}

.trend-header {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 16px;
}

.trend-content {
  height: calc(100% - 50px);
  display: flex;
  align-items: end;
  justify-content: space-between;
  padding: 0 20px;
}

.trend-line {
  display: flex;
  align-items: end;
  justify-content: space-between;
  width: 100%;
  height: 100%;
  border-bottom: 2px solid #f0f0f0;
  border-left: 2px solid #f0f0f0;
}

.trend-point {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
}

.point-value {
  background: #1890ff;
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
  margin-bottom: 8px;
}

.point-date {
  font-size: 11px;
  color: #8c8c8c;
}

.position-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.position-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.position-info {
  display: flex;
  flex-direction: column;
  min-width: 120px;
}

.position-name {
  font-weight: 500;
  color: #262626;
}

.position-count {
  font-size: 12px;
  color: #8c8c8c;
}

.position-bar {
  flex: 1;
  height: 8px;
  background: #f5f5f5;
  border-radius: 4px;
  overflow: hidden;
}

.position-fill {
  height: 100%;
  background: linear-gradient(90deg, #722ed1, #9254de);
  transition: width 0.3s ease;
}

.position-percentage {
  min-width: 40px;
  text-align: right;
  font-weight: 500;
  color: #262626;
}

.table-card {
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.source-cell {
  display: flex;
  align-items: center;
  gap: 8px;
}

.source-icon {
  font-size: 16px;
}

.department-cell {
  display: flex;
  align-items: center;
  gap: 8px;
}

.department-icon {
  font-size: 16px;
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

  .chart-container {
    height: 250px;
  }

  .trend-content {
    padding: 0 10px;
  }

  .source-item,
  .position-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }

  .source-bar,
  .position-bar {
    width: 100%;
  }
}
</style>
