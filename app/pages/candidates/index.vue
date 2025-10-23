<template>
  <div class="candidate-list">
    <!-- Header -->
    <div class="page-header">
      <div class="header-content">
        <div class="header-left">
          <h1 class="page-title">Danh sách ứng viên</h1>
          <p class="page-subtitle">Quản lý và theo dõi tất cả ứng viên</p>
        </div>
        <div class="header-right">
          <a-space>
            <a-button type="primary" @click="handleAddClick">
              <template #icon>
                <PlusOutlined />
              </template>
              Thêm ứng viên
            </a-button>
          </a-space>
        </div>
      </div>
    </div>

    <!-- Filters and Search -->
    <a-card class="filter-card mb-4">
      <a-row :gutter="[16, 16]">
        <a-col :xs="24" :sm="12" :md="8" :lg="6">
          <a-input-search
            v-model:value="searchQuery"
            placeholder="Tìm kiếm ứng viên..."
            enter-button
            @search="handleSearch"
            @input="handleSearchInput"
          />
        </a-col>

        <a-col :xs="24" :sm="12" :md="8" :lg="6">
          <a-select
            v-model:value="filters.status"
            placeholder="Trạng thái"
            mode="multiple"
            allow-clear
            style="width: 100%"
            @change="handleStatusFilterChange"
          >
            <a-select-option
              v-for="status in statusOptions"
              :key="status.value"
              :value="status.value"
            >
              {{ status.label }}
            </a-select-option>
          </a-select>
        </a-col>

        <a-col :xs="24" :sm="12" :md="8" :lg="6">
          <a-select
            v-model:value="filters.position"
            placeholder="Vị trí"
            mode="multiple"
            allow-clear
            style="width: 100%"
            @change="handlePositionFilterChange"
          >
            <a-select-option
              v-for="position in positionOptions"
              :key="position.value"
              :value="position.value"
            >
              {{ position.label }}
            </a-select-option>
          </a-select>
        </a-col>

        <a-col :xs="24" :sm="12" :md="8" :lg="6">
          <a-select
            v-model:value="sortBy.field"
            placeholder="Sắp xếp theo"
            style="width: 100%"
            @change="handleSortFieldChange"
          >
            <a-select-option
              v-for="sort in sortOptions"
              :key="sort.value"
              :value="sort.value"
            >
              {{ sort.label }}
            </a-select-option>
          </a-select>
        </a-col>
      </a-row>

      <!-- Active Filters -->
      <div v-if="hasActiveFilters" class="active-filters mt-4">
        <span class="filter-label">Bộ lọc đang áp dụng:</span>
        <a-space wrap>
          <a-tag
            v-for="filter in activeFilters"
            :key="filter.key"
            closable
            @close="removeFilter(filter.key)"
          >
            {{ filter.label }}
          </a-tag>
          <a-button type="link" size="small" @click="clearAllFilters">
            Xóa tất cả
          </a-button>
        </a-space>
      </div>
    </a-card>

    <!-- Bulk Actions -->
    <div v-if="selectedCandidates.length > 0" class="bulk-actions mb-4">
      <a-alert
        :message="`Đã chọn ${selectedCandidates.length} ứng viên`"
        type="info"
        show-icon
        closable
      >
        <template #action>
          <a-space>
            <a-button size="small" @click="bulkChangeStatus">
              Thay đổi trạng thái
            </a-button>
            <a-button size="small" @click="bulkSendEmail">
              Gửi email
            </a-button>
            <a-button size="small" danger @click="bulkDelete">
              Xóa
            </a-button>
            <a-button size="small" @click="deselectAll">
              Bỏ chọn tất cả
            </a-button>
          </a-space>
        </template>
      </a-alert>
    </div>

    <!-- Candidates Table -->
    <a-card class="table-card">
      <template #title>
        <div class="table-header">
          <span>Danh sách ứng viên ({{ filteredCandidates.length }})</span>
          <a-space>
            <a-button @click="exportCandidates">
              <template #icon>
                <ExportOutlined />
              </template>
              Xuất Excel
            </a-button>
            <a-button @click="refreshData">
              <template #icon>
                <ReloadOutlined />
              </template>
              Làm mới
            </a-button>
          </a-space>
        </div>
      </template>

      <a-table
        :columns="tableColumns"
        :data-source="paginatedCandidates"
        :loading="loading"
        :pagination="paginationConfig"
        :row-selection="rowSelection"
        :scroll="{ x: 2000, y: 600 }"
        row-key="id"
        @change="handleTableChange"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'avatar'">
            <a-avatar :src="record.personalInfo.avatar" :size="40">
              {{ record.personalInfo.fullName.charAt(0) }}
            </a-avatar>
          </template>

          <template v-if="column.key === 'fullName'">
            <div class="candidate-info">
              <div class="candidate-name">
                <a @click="viewCandidate(record.id)" style="cursor: pointer; color: #1890ff; text-decoration: none;">
                  {{ record.personalInfo.fullName }}
                </a>
              </div>
            </div>
          </template>

          <template v-if="column.key === 'phone'">
            {{ record.personalInfo.phone || record.personalInfo.mobile }}
          </template>

          <template v-if="column.key === 'email'">
            {{ record.personalInfo.email }}
          </template>

          <template v-if="column.key === 'rating'">
                <a-rate
                  :value="record.applicationInfo.rating || 0"
                  disabled
                  :count="5"
                />
          </template>

          <template v-if="column.key === 'position'">
            <div class="position-info">
              <div class="position-title">{{ record.applicationInfo.position }}</div>
              <div class="position-department">{{ record.applicationInfo.department }}</div>
            </div>
          </template>

          <template v-if="column.key === 'recruitmentRound'">
            {{ record.applicationInfo.recruitmentRound }}
          </template>

          <template v-if="column.key === 'appliedDate'">
            {{ formatDate(record.applicationInfo.appliedDate) }}
          </template>

          <template v-if="column.key === 'source'">
            {{ record.applicationInfo.source }}
          </template>

          <template v-if="column.key === 'educationDegree'">
            {{ record.personalInfo.educationDegree }}
          </template>

          <template v-if="column.key === 'educationPlace'">
            {{ record.personalInfo.educationPlace }}
          </template>

          <template v-if="column.key === 'educationMajor'">
            {{ record.personalInfo.educationMajor }}
          </template>

          <template v-if="column.key === 'workPlaceRecent'">
            {{ record.personalInfo.workPlaceRecent }}
          </template>

          <template v-if="column.key === 'attractivePersonnel'">
            {{ record.personalInfo.attractivePersonnel }}
          </template>

          <template v-if="column.key === 'actions'">
            <a-space>
              <a-button type="link" size="small" @click="viewCandidate(record.id)">
                <EyeOutlined />
              </a-button>
              <a-button type="link" size="small" @click="editCandidate(record.id)">
                <EditOutlined />
              </a-button>
              <a-button type="link" size="small" danger @click="deleteCandidate(record.id)">
                <DeleteOutlined />
              </a-button>
            </a-space>
          </template>
        </template>
      </a-table>
    </a-card>

    <!-- Add Candidate Modal -->
    <CandidateFormModal
      v-model:visible="showAddModal"
      @success="handleAddSuccess"
    />

    <!-- Candidate Profile Modal -->
    <CandidateProfileModal
      v-model:visible="showProfileModal"
      :candidate-id="selectedCandidateId"
    />

    <!-- Bulk Actions Modal -->
    <!-- <ClientOnly>
      <BulkActionsModal
        v-model:visible="showBulkModal"
        :selected-count="selectedCandidates.length"
        :action-type="bulkActionType"
        @success="handleBulkSuccess"
      />
    </ClientOnly> -->
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import {
  PlusOutlined,
  ExportOutlined,
  ReloadOutlined,
  EyeOutlined,
  EditOutlined,
  DeleteOutlined
} from '@ant-design/icons-vue'
import { Modal, message } from 'ant-design-vue'
import { storeToRefs } from 'pinia'
import { useCandidateListStore } from '../../../stores/candidate-list.store'
import type { Candidate, FilterState, SortOption } from '../../../types'
// @ts-ignore
import CandidateFormModal from '../../../components/CandidateFormModal.vue'
// @ts-ignore
import CandidateProfileModal from '../../../components/CandidateProfileModal.vue'

const candidateStore = useCandidateListStore()

// Reactive data
const searchQuery = ref('')
const showAddModal = ref(false)
const showProfileModal = ref(false)
const selectedCandidateId = ref('')
const showBulkModal = ref(false)
const bulkActionType = ref('')
const searchTimeout = ref<number>()

// Computed properties
const {
  candidates,
  filteredCandidates,
  selectedCandidates,
  loading,
  pagination,
  filters: storeFilters,
  sortBy: storeSortBy
} = storeToRefs(candidateStore)

// Use store filters and sortBy directly
const filters = storeFilters
const sortBy = storeSortBy

// Constants for better maintainability
const statusOptions = [
  { value: 'applied', label: 'Đã nộp' },
  { value: 'under_review', label: 'Đang xem xét' },
  { value: 'interviewed', label: 'Đã phỏng vấn' },
  { value: 'hired', label: 'Đã tuyển' },
  { value: 'rejected', label: 'Từ chối' }
]

const positionOptions = [
  { value: 'Frontend Developer', label: 'Frontend Developer' },
  { value: 'Backend Developer', label: 'Backend Developer' },
  { value: 'Full Stack Developer', label: 'Full Stack Developer' },
  { value: 'UI/UX Designer', label: 'UI/UX Designer' }
]

const sortOptions = [
  { value: 'appliedDate', label: 'Ngày ứng tuyển' },
  { value: 'fullName', label: 'Tên' },
  { value: 'position', label: 'Vị trí' },
  { value: 'rating', label: 'Đánh giá' }
]


// Memoized computed properties for better performance
const paginatedCandidates = computed(() => {
  const start = (pagination.value.current - 1) * pagination.value.pageSize
  const end = start + pagination.value.pageSize
  return filteredCandidates.value.slice(start, end)
})

const paginationConfig = computed(() => ({
  current: pagination.value.current,
  pageSize: pagination.value.pageSize,
  total: pagination.value.total,
  showSizeChanger: true,
  showQuickJumper: true,
  showTotal: (total: number, range: [number, number]) =>
    `${range[0]}-${range[1]} của ${total} ứng viên`
}))

const hasActiveFilters = computed(() => {
  return Object.values(filters.value).some(value =>
    Array.isArray(value) ? value.length > 0 : value
  )
})

const activeFilters = computed(() => {
  const active: Array<{ key: string; label: string }> = []

  if (filters.value.status && filters.value.status.length > 0) {
    active.push({
      key: 'status',
      label: `Trạng thái: ${filters.value.status.join(', ')}`
    })
  }

  if (filters.value.position && filters.value.position.length > 0) {
    active.push({
      key: 'position',
      label: `Vị trí: ${filters.value.position.join(', ')}`
    })
  }

  return active
})

// Memoized table columns
const tableColumns = computed(() => [
  {
    title: '',
    key: 'avatar',
    width: 60,
    align: 'center' as const
  },
  {
    title: 'Họ và tên',
    key: 'fullName',
    sorter: true,
    width: 250
  },
  {
    title: 'Số điện thoại',
    key: 'phone',
    width: 150,
    sorter: true
  },
  {
    title: 'Email',
    key: 'email',
    width: 200,
    sorter: true
  },
  {
    title: 'Đánh giá',
    key: 'rating',
    width: 150,
    sorter: true
  },
  {
    title: 'Vị trí tuyển dụng',
    key: 'position',
    sorter: true,
    width: 200
  },
  {
    title: 'Vòng tuyển dụng',
    key: 'recruitmentRound',
    width: 200,
    sorter: true,
  },
  {
    title: 'Ngày ứng tuyển',
    key: 'appliedDate',
    width: 120,
    sorter: true
  },
  {
    title: 'Nguồn ứng viên',
    key: 'source',
    width: 150,
    sorter: true
  },
  {
    title: 'Trình độ đào tạo',
    key: 'educationDegree',
    width: 150,
    sorter: true
  },
  {
    title: 'Nơi đào tạo',
    key: 'educationPlace',
    width: 200,
    sorter: true
  },
  {
    title: 'Chuyên ngành',
    key: 'educationMajor',
    width: 150,
    sorter: true
  },
  {
    title: 'Nơi làm việc gần đây',
    key: 'workPlaceRecent',
    width: 200,
    sorter: true
  },
  {
    title: 'Nhân sự khai thác',
    key: 'attractivePersonnel',
    width: 150,
    sorter: true
  },
  {
    title: 'Thao tác',
    key: 'actions',
    width: 120,
    align: 'center' as const
  }
])


// Row selection
const rowSelection = computed(() => ({
  selectedRowKeys: selectedCandidates.value,
  onChange: (selectedRowKeys: any[]) => {
    candidateStore.selectedCandidates = selectedRowKeys as string[]
  },
  onSelectAll: (selected: boolean, selectedRows: Candidate[], changeRows: Candidate[]) => {
    if (selected) {
      candidateStore.selectAllCandidates()
    } else {
      candidateStore.deselectAllCandidates()
    }
  }
}))

// Optimized methods with better performance
const handleSearch = () => {
  candidateStore.setSearchQuery(searchQuery.value)
}

const handleSearchInput = () => {
  // Debounced search with better performance
  if (searchTimeout.value) {
    clearTimeout(searchTimeout.value)
  }
  searchTimeout.value = setTimeout(() => {
    handleSearch()
  }, 300)
}

const handleStatusFilterChange = () => {
  candidateStore.applyFilters()
}

const handlePositionFilterChange = () => {
  candidateStore.applyFilters()
}

const handleSortFieldChange = () => {
  candidateStore.applyFilters()
}

// Event handlers
const handleAddClick = () => {
  showAddModal.value = true
}

const handleTableChange = (pagination: any, filters: any, sorter: any) => {
  candidateStore.setPagination({
    current: pagination.current,
    pageSize: pagination.pageSize
  })

  if (sorter.field) {
    candidateStore.setSortBy({
      field: sorter.field,
      order: sorter.order === 'ascend' ? 'asc' : 'desc'
    })
  }
}

const removeFilter = (key: string) => {
  if (key === 'status') {
    candidateStore.filters.status = []
  } else if (key === 'position') {
    candidateStore.filters.position = []
  }
  candidateStore.applyFilters()
}

const clearAllFilters = () => {
  candidateStore.filters = {
    status: [],
    position: [],
    department: [],
    source: [],
    skills: [],
    tags: []
  }
  searchQuery.value = ''
  candidateStore.setSearchQuery('')
  candidateStore.applyFilters()
}

// Optimized utility functions
const formatDate = (date: Date) => {
  return new Date(date).toLocaleDateString('vi-VN')
}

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

const exportCandidates = () => {
  candidateStore.exportCandidates('excel')
}

const refreshData = () => {
  candidateStore.fetchCandidates()
}

const viewCandidate = (id: string) => {
  selectedCandidateId.value = id
  showProfileModal.value = true
}

const editCandidate = (id: string) => {
  // TODO: Implement edit functionality
}

const deleteCandidate = (id: string) => {
  Modal.confirm({
    title: 'Xác nhận xóa',
    content: 'Bạn có chắc chắn muốn xóa ứng viên này?',
    okText: 'Xóa',
    okType: 'danger',
    cancelText: 'Hủy',
    onOk: () => {
      candidateStore.deleteCandidate(id)
    }
  })
}

const bulkChangeStatus = () => {
  bulkActionType.value = 'changeStatus'
  showBulkModal.value = true
}

const bulkSendEmail = () => {
  bulkActionType.value = 'sendEmail'
  showBulkModal.value = true
}

const bulkDelete = () => {
  Modal.confirm({
    title: 'Xác nhận xóa',
    content: `Bạn có chắc chắn muốn xóa ${selectedCandidates.value.length} ứng viên đã chọn?`,
    okText: 'Xóa',
    okType: 'danger',
    cancelText: 'Hủy',
    onOk: () => {
      candidateStore.deleteCandidates(selectedCandidates.value)
    }
  })
}

const deselectAll = () => {
  candidateStore.deselectAllCandidates()
}

const handleAddSuccess = () => {
  showAddModal.value = false
  candidateStore.fetchCandidates()
}

const handleBulkSuccess = () => {
  showBulkModal.value = false
  candidateStore.fetchCandidates()
}

// Lifecycle with optimized error handling
onMounted(async () => {
  try {
    await candidateStore.fetchCandidates()
  } catch (error) {
    console.error('Error fetching candidates:', error)
    message.error('Không thể tải danh sách ứng viên')
  }
})

onUnmounted(() => {
  if (searchTimeout.value) {
    clearTimeout(searchTimeout.value)
  }
})

// Set page title - handled by Nuxt automatically
</script>

<style scoped>
.candidate-list {
  padding: 0;
}

.page-header {
  margin-bottom: 16px;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: centerC;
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

.filter-card {
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 16px;
}

.active-filters {
  padding-top: 16px;
  border-top: 1px solid #f0f0f0;
}

.filter-label {
  color: #8c8c8c;
  margin-right: 8px;
}

.bulk-actions {
  margin-bottom: 16px;
}

.table-card {
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}
.table-card :deep(.ant-card-body), .filter-card :deep(.ant-card-body) {
    padding: 16px;
}
.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.candidate-info {
  display: flex;
  flex-direction: column;
}

.candidate-name a {
  font-weight: 500;
  color: #1890ff;
  text-decoration: none;
}

.candidate-name a:hover {
  text-decoration: underline;
}

.candidate-contact {
  font-size: 12px;
  color: #8c8c8c;
}

.position-info {
  display: flex;
  flex-direction: column;
}

.position-title {
  font-weight: 500;
  color: #262626;
}

.position-department {
  font-size: 12px;
  color: #8c8c8c;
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

  .table-header {
    flex-direction: column;
    gap: 12px;
    align-items: flex-start;
  }
}
</style>
