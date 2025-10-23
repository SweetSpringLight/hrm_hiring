<template>
  <div class="talent-pool">
    <!-- Header -->
    <div class="page-header">
      <div class="header-content">
        <div class="header-left">
          <h1 class="page-title">Kho tiềm năng</h1>
          <p class="page-subtitle">Quản lý và phát triển cơ sở dữ liệu ứng viên tiềm năng</p>
        </div>
         <div class="header-right">
           <a-space>
             <a-button type="primary" @click="showAddModal = true">
               <template #icon>
                 <PlusOutlined />
               </template>
               Thêm ứng viên
             </a-button>
           </a-space>
         </div>
      </div>
    </div>


    <!-- Filters and Search Section -->
    <a-card class="filter-card mb-4">
      <div class="filter-container">
        <!-- Main Filters Row -->
        <div class="main-filters">
          <a-row :gutter="[16, 16]" align="middle">
            <!-- Search Input -->
            <a-col :xs="24" :sm="12" :md="8" :lg="6">
              <div class="filter-item">
                <label class="filter-label">Tìm kiếm</label>
                <a-input
                  v-model:value="searchQuery"
                  placeholder="Tìm kiếm nhanh trong danh sách"
                  allow-clear
                  @change="handleSearchChange"
                >
                  <template #prefix>
                    <SearchOutlined />
                  </template>
                </a-input>
              </div>
            </a-col>

            <!-- Unit Filter -->
            <a-col :xs="24" :sm="12" :md="6" :lg="4">
              <div class="filter-item">
                <label class="filter-label">Đơn vị</label>
                <a-select
                  v-model:value="filters.unit"
                  placeholder="Tất cả đơn vị"
                  style="width: 100%"
                  @change="handleFilterChange"
                >
                  <a-select-option value="all">Tất cả đơn vị</a-select-option>
                  <a-select-option value="hr">Phòng Nhân sự</a-select-option>
                  <a-select-option value="it">Phòng IT</a-select-option>
                  <a-select-option value="sales">Phòng Kinh doanh</a-select-option>
                  <a-select-option value="marketing">Phòng Marketing</a-select-option>
                </a-select>
              </div>
            </a-col>

            <!-- Potential Type Filter -->
            <a-col :xs="24" :sm="12" :md="6" :lg="4">
              <div class="filter-item">
                <label class="filter-label">Loại tiềm năng</label>
                <a-select
                  v-model:value="filters.potentialType"
                  placeholder="Tất cả"
                  style="width: 100%"
                  @change="handleFilterChange"
                >
                  <a-select-option value="all">Tất cả</a-select-option>
                  <a-select-option value="potential-a">Tiềm năng A</a-select-option>
                  <a-select-option value="potential-b">Tiềm năng B</a-select-option>
                </a-select>
              </div>
            </a-col>

            <!-- Filter Actions -->
            <a-col :xs="24" :sm="12" :md="4" :lg="4">
              <div class="filter-actions">
                <a-button type="link" @click="clearAllFilters" :disabled="!hasActiveFilters">
                  <template #icon>
                    <ClearOutlined />
                  </template>
                  Xóa bộ lọc
                </a-button>
              </div>
            </a-col>
          </a-row>
        </div>

        <!-- Active Filters Display -->
        <div v-if="hasActiveFilters" class="active-filters">
          <div class="active-filters-header">
            <span class="active-filters-title">Bộ lọc đang áp dụng:</span>
            <a-button type="link" size="small" @click="clearAllFilters">
              Xóa tất cả
            </a-button>
          </div>
          <div class="active-filters-tags">
            <a-tag
              v-for="filter in activeFilters"
              :key="filter.key"
              closable
              @close="removeFilter(filter.key)"
            >
              {{ filter.label }}
            </a-tag>
          </div>
        </div>
      </div>
    </a-card>

    <!-- Main Content Table -->
    <a-card class="table-card">
      <template #title>
        <div class="table-header">
          <span>Danh sách ứng viên ({{ mockFilteredCandidates.length }})</span>
        </div>
      </template>

      <a-table
        :columns="columns"
        :data-source="paginatedCandidates"
        :loading="loading"
        :pagination="paginationConfig"
        :row-selection="rowSelection"
        row-key="id"
        @change="handleTableChange"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'candidate'">
            <div class="candidate-info">
              <a-avatar :size="40" :src="record.avatar">
                {{ record.fullName?.charAt(0) || '?' }}
              </a-avatar>
              <div class="candidate-details">
                <div class="candidate-name">
                  {{ record.fullName || 'N/A' }}
                  <a-tag v-if="record.isNew" color="blue" size="small" class="ml-2">MỚI</a-tag>
                </div>
                <div class="candidate-position">{{ record.preferredPosition || 'N/A' }}</div>
              </div>
            </div>
          </template>

          <template v-if="column.key === 'phone'">
            {{ record.phone || '-' }}
          </template>

          <template v-if="column.key === 'email'">
            {{ record.email || '-' }}
          </template>

          <template v-if="column.key === 'campaign'">
            {{ record.campaign || '-' }}
          </template>

          <template v-if="column.key === 'position'">
            {{ record.position || '-' }}
          </template>

          <template v-if="column.key === 'recruitmentRound'">
            {{ record.recruitmentRound || '-' }}
          </template>

          <template v-if="column.key === 'rating'">
            <a-rate :value="record.rating || 0" disabled :count="5" />
          </template>

          <template v-if="column.key === 'applicationDate'">
            {{ record.applicationDate ? formatDate(record.applicationDate) : '-' }}
          </template>

           <template v-if="column.key === 'actions'">
             <a-space>
               <a-button type="link" size="small" @click="viewCandidate(record.id)">
                 <EyeOutlined />
               </a-button>
               <a-button type="link" size="small" @click="editCandidate(record.id)">
                 <EditOutlined />
               </a-button>
               <a-button type="link" size="small" danger @click="removeFromTalentPool(record.id)">
                 <DeleteOutlined />
               </a-button>
             </a-space>
           </template>
        </template>
      </a-table>
    </a-card>

    <!-- Modals -->
    <AddToTalentPoolModal
      v-model:visible="showAddModal"
      @success="handleAddSuccess"
    />

    <ViewTalentPoolCandidateModal
      v-model:visible="showViewModal"
      :candidate-id="selectedCandidateId"
      @success="handleViewSuccess"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import {
  PlusOutlined,
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  SearchOutlined,
  ClearOutlined
} from '@ant-design/icons-vue'
import { Modal, message } from 'ant-design-vue'
import { storeToRefs } from 'pinia'
import { useTalentPoolStore } from '../../../stores/talent-pool.store'
import type { TalentPoolCandidate, FilterState, SortOption } from '../../../types'

// Modal components - using defineAsyncComponent for better performance
import { defineAsyncComponent } from 'vue'

const AddToTalentPoolModal = defineAsyncComponent(() => import('../../../components/AddToTalentPoolModal.vue'))
const ViewTalentPoolCandidateModal = defineAsyncComponent(() => import('../../../components/ViewTalentPoolCandidateModal.vue'))

const talentPoolStore = useTalentPoolStore()

// Reactive data
const showAddModal = ref(false)
const showViewModal = ref(false)
const selectedCandidateId = ref('')
const searchQuery = ref('')


// Filters and sorting
const filters = ref<any>({
  unit: 'all',
  potentialType: 'all',
  potentialLevel: [],
  status: [],
  skills: [],
  location: [],
  experience: '',
  dateRange: []
})

const sortBy = ref<any>({
  field: 'addedDate',
  order: 'desc'
})

// Mock data for talent pool based on mock-interview.json
const mockCandidates = ref([
  {
    id: '1',
    fullName: 'Vũ Đình Trung',
    phone: '0917349266',
    email: 'trung.d.vu@outlook.com',
    avatar: '17ae943c-217c-43dc-825e-30ffd061d966.png',
    avatarColor: '#39C5AB',
    preferredPosition: 'Nhân viên Kế toán',
    campaign: 'Chiến dịch gửi email marketing',
    position: 'Nhân viên Kế toán',
    recruitmentRound: 'Ứng tuyển',
    rating: 4,
    applicationDate: new Date('2025-03-21'),
    potentialLevel: 'high',
    status: 'active',
    isNew: false,
    educationDegree: 'Cử nhân đại học',
    educationPlace: 'Đại học Kinh tế quốc dân',
    educationMajor: 'Kế toán',
    attractivePersonnel: 'Lê Thị Tố Uyên',
    score: 0,
    active: 1
  },
  {
    id: '2',
    fullName: 'Nguyễn Văn A',
    phone: '0988666888',
    email: 'ammn.info@gmail.com',
    avatar: null,
    avatarColor: '#AA64E3',
    preferredPosition: 'Kế toán bán hàng',
    campaign: 'Chiến dịch A',
    position: 'Kế toán bán hàng',
    recruitmentRound: 'Offer',
    rating: 5,
    applicationDate: new Date('2025-06-26'),
    potentialLevel: 'high',
    status: 'active',
    isNew: false,
    educationDegree: 'Cử nhân đại học',
    educationPlace: 'Đại học Kinh tế - Kỹ thuật Công nghiệp',
    educationMajor: 'Kỹ thuật Giao thông',
    attractivePersonnel: 'Trần Vũ Tuấn',
    score: 0,
    active: 1
  },
  {
    id: '3',
    fullName: 'Trần Thị Hòa',
    phone: '0987654321',
    email: 'hoa.tran@gmail.com',
    avatar: null,
    avatarColor: '#64D271',
    preferredPosition: 'Nhân viên IT',
    campaign: 'Chiến dịch IT 2025',
    position: 'Nhân viên IT',
    recruitmentRound: 'Phỏng vấn',
    rating: 4,
    applicationDate: new Date('2025-03-20'),
    potentialLevel: 'medium',
    status: 'active',
    isNew: true,
    educationDegree: 'Cử nhân đại học',
    educationPlace: 'Đại học Bách Khoa',
    educationMajor: 'Công nghệ thông tin',
    attractivePersonnel: 'Nguyễn Văn B',
    score: 0,
    active: 1
  },
  {
    id: '4',
    fullName: 'Nguyễn Thị Lan',
    phone: '0912345678',
    email: 'lan.nguyen@yahoo.com',
    avatar: null,
    avatarColor: '#FF6B6B',
    preferredPosition: 'Nhân viên Marketing',
    campaign: 'Chiến dịch Marketing',
    position: 'Nhân viên Marketing',
    recruitmentRound: 'Thi tuyển',
    rating: 3,
    applicationDate: new Date('2025-03-19'),
    potentialLevel: 'medium',
    status: 'active',
    isNew: true,
    educationDegree: 'Thạc sĩ',
    educationPlace: 'Đại học Kinh tế TP.HCM',
    educationMajor: 'Marketing',
    attractivePersonnel: 'Phạm Văn C',
    score: 0,
    active: 1
  },
  {
    id: '5',
    fullName: 'Lê Văn Nam',
    phone: '0977777777',
    email: 'nam.le@gmail.com',
    avatar: null,
    avatarColor: '#4ECDC4',
    preferredPosition: 'Nhân viên Hành chính',
    campaign: null,
    position: 'Nhân viên Hành chính',
    recruitmentRound: 'Ứng tuyển',
    rating: 2,
    applicationDate: new Date('2025-03-17'),
    potentialLevel: 'low',
    status: 'passive',
    isNew: false,
    educationDegree: 'Cao đẳng',
    educationPlace: 'Cao đẳng Kinh tế',
    educationMajor: 'Quản trị kinh doanh',
    attractivePersonnel: 'Trần Thị D',
    score: 0,
    active: 1
  },
  {
    id: '6',
    fullName: 'Phạm Thị Mai',
    phone: '0966666666',
    email: 'mai.pham@yahoo.com',
    avatar: null,
    avatarColor: '#45B7D1',
    preferredPosition: 'Nhân viên Nhân sự',
    campaign: 'Chiến dịch HR',
    position: 'Nhân viên Nhân sự',
    recruitmentRound: 'Phỏng vấn',
    rating: 4,
    applicationDate: new Date('2025-03-16'),
    potentialLevel: 'high',
    status: 'active',
    isNew: false,
    educationDegree: 'Cử nhân đại học',
    educationPlace: 'Đại học Lao động Xã hội',
    educationMajor: 'Quản trị nhân lực',
    attractivePersonnel: 'Nguyễn Văn E',
    score: 0,
    active: 1
  },
  {
    id: '7',
    fullName: 'Hoàng Văn Đức',
    phone: '0955555555',
    email: 'duc.hoang@gmail.com',
    avatar: null,
    avatarColor: '#F7DC6F',
    preferredPosition: 'Nhân viên Kế toán',
    campaign: null,
    position: 'Nhân viên Kế toán',
    recruitmentRound: 'Từ chối',
    rating: 1,
    applicationDate: new Date('2025-03-15'),
    potentialLevel: 'low',
    status: 'not_interested',
    isNew: false,
    educationDegree: 'Trung cấp',
    educationPlace: 'Trường Trung cấp Kinh tế',
    educationMajor: 'Kế toán',
    attractivePersonnel: 'Lê Thị F',
    score: 0,
    active: 1
  },
  {
    id: '8',
    fullName: 'Bùi Thị Hương',
    phone: '0944444444',
    email: 'huong.bui@outlook.com',
    avatar: null,
    avatarColor: '#BB8FCE',
    preferredPosition: 'Nhân viên Kinh doanh',
    campaign: 'Chiến dịch Kinh doanh',
    position: 'Nhân viên Kinh doanh',
    recruitmentRound: 'Đã tuyển',
    rating: 5,
    applicationDate: new Date('2025-03-18'),
    potentialLevel: 'high',
    status: 'active',
    isNew: true,
    educationDegree: 'Cử nhân đại học',
    educationPlace: 'Đại học Thương mại',
    educationMajor: 'Kinh doanh quốc tế',
    attractivePersonnel: 'Vũ Văn G',
    score: 0,
    active: 1
  }
])

// Computed properties
const { candidates, filteredCandidates, loading, pagination } = storeToRefs(talentPoolStore)

// Override with mock data for now
const mockFilteredCandidates = computed(() => {
  let filtered = [...mockCandidates.value]

  // Apply search filter
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(candidate =>
      candidate.fullName.toLowerCase().includes(query) ||
      candidate.email.toLowerCase().includes(query) ||
      candidate.phone.includes(query)
    )
  }

  // Apply unit filter
  if (filters.value.unit && filters.value.unit !== 'all') {
    // Mock unit filtering based on position
    const unitMap = {
      'hr': ['Nhân sự', 'Hành chính'],
      'it': ['IT', 'Lập trình'],
      'sales': ['Kinh doanh', 'Bán hàng'],
      'marketing': ['Marketing']
    }
    const unitPositions = unitMap[filters.value.unit as keyof typeof unitMap] || []
    filtered = filtered.filter(candidate =>
      unitPositions.some((pos: string) =>
        candidate.preferredPosition.includes(pos) ||
        candidate.position.includes(pos)
      )
    )
  }

  // Apply potential type filter
  if (filters.value.potentialType && filters.value.potentialType !== 'all') {
    if (filters.value.potentialType === 'potential-a') {
      filtered = filtered.filter(candidate => candidate.potentialLevel === 'high')
    } else if (filters.value.potentialType === 'potential-b') {
      filtered = filtered.filter(candidate => candidate.potentialLevel === 'medium')
    }
  } else if (filters.value.potentialType === 'all') {
    // When "Tất cả" is selected, only show high and medium potential (A and B)
    filtered = filtered.filter(candidate =>
      candidate.potentialLevel === 'high' || candidate.potentialLevel === 'medium'
    )
  }

  return filtered
})

const paginatedCandidates = computed(() => {
  const start = (pagination.value.current - 1) * pagination.value.pageSize
  const end = start + pagination.value.pageSize
  return mockFilteredCandidates.value.slice(start, end)
})

const paginationConfig = computed(() => ({
  current: pagination.value.current,
  pageSize: pagination.value.pageSize,
  total: mockFilteredCandidates.value.length,
  showSizeChanger: true,
  showQuickJumper: true,
  showTotal: (total: number, range: [number, number]) =>
    `Tổng: ${total} bản ghi`,
  pageSizeOptions: ['10', '25', '50', '100']
}))

const hasActiveFilters = computed(() => {
  return Object.values(filters.value).some(value =>
    Array.isArray(value) ? value.length > 0 : value && value !== 'all'
  )
})

const activeFilters = computed(() => {
  const active: Array<{ key: string; label: string }> = []

  if (filters.value.potentialType && filters.value.potentialType !== 'all') {
    active.push({
      key: 'potentialType',
      label: `Loại tiềm năng: ${getPotentialTypeText(filters.value.potentialType)}`
    })
  }

  if (filters.value.potentialLevel && filters.value.potentialLevel.length > 0) {
    active.push({
      key: 'potentialLevel',
      label: `Tiềm năng: ${filters.value.potentialLevel.join(', ')}`
    })
  }

  if (filters.value.status && filters.value.status.length > 0) {
    active.push({
      key: 'status',
      label: `Trạng thái: ${filters.value.status.join(', ')}`
    })
  }

  if (filters.value.skills && filters.value.skills.length > 0) {
    active.push({
      key: 'skills',
      label: `Kỹ năng: ${filters.value.skills.join(', ')}`
    })
  }

  return active
})

// Table columns
const columns = [
  {
    title: 'Ứng viên',
    key: 'candidate',
    sorter: true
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
    title: 'Chiến dịch tuyển dụng',
    key: 'campaign',
    width: 200
  },
  {
    title: 'Vị trí tuyển dụng',
    key: 'position',
    width: 150
  },
  {
    title: 'Vòng tuyển dụng',
    key: 'recruitmentRound',
    width: 150
  },
  {
    title: 'Đánh giá',
    key: 'rating',
    width: 120,
    sorter: true
  },
  {
    title: 'Ngày ứng tuyển',
    key: 'applicationDate',
    width: 150,
    sorter: true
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
  onChange: (selectedRowKeys: any[]) => {
    // Handle bulk selection
  }
}

// Methods
const handleSearch = () => {
  talentPoolStore.setSearchQuery(searchQuery.value)
}

const handleSearchChange = () => {
  // Debounced search
  clearTimeout(searchTimeout.value)
  searchTimeout.value = setTimeout(() => {
    handleSearch()
  }, 300)
}

const handleFilterChange = () => {
  talentPoolStore.setFilters(filters.value)
}

const handleSortChange = () => {
  // talentPoolStore.setSortBy(sortBy.value)
}

const handleTableChange = (pagination: any, filters: any, sorter: any) => {
  talentPoolStore.setPagination({
    current: pagination.current,
    pageSize: pagination.pageSize
  })

  if (sorter.field) {
    // talentPoolStore.setSortBy({
    //   field: sorter.field,
    //   order: sorter.order === 'ascend' ? 'asc' : 'desc'
    // })
  }
}

const removeFilter = (key: string) => {
  if (key === 'potentialType') {
    filters.value.potentialType = 'all'
  } else if (key === 'potentialLevel') {
    filters.value.potentialLevel = []
  } else if (key === 'status') {
    filters.value.status = []
  } else if (key === 'skills') {
    filters.value.skills = []
  }
  handleFilterChange()
}

const clearAllFilters = () => {
  filters.value = {
    unit: 'all',
    potentialType: 'all',
    potentialLevel: [],
    status: [],
    skills: [],
    location: [],
    experience: '',
    dateRange: []
  }
  searchQuery.value = ''
  talentPoolStore.setFilters(filters.value)
  talentPoolStore.setSearchQuery('')
}

const viewCandidate = (id: string) => {
  selectedCandidateId.value = id
  showViewModal.value = true
}

const editCandidate = (id: string) => {
  // TODO: Implement edit functionality
  console.log('Edit candidate:', id)
}

const removeFromTalentPool = (id: string) => {
  Modal.confirm({
    title: 'Xác nhận xóa',
    content: 'Bạn có chắc chắn muốn xóa ứng viên này khỏi kho tiềm năng?',
    okText: 'Xóa',
    okType: 'danger',
    cancelText: 'Hủy',
    onOk: () => {
      talentPoolStore.removeFromTalentPool(id)
    }
  })
}


const handleAddSuccess = () => {
  showAddModal.value = false
  talentPoolStore.fetchCandidates()
}

const handleViewSuccess = () => {
  showViewModal.value = false
  talentPoolStore.fetchCandidates()
}

// Utility functions
const getPotentialTypeText = (type: string) => {
  const texts: Record<string, string> = {
    all: 'Tất cả',
    'potential-a': 'Tiềm năng A',
    'potential-b': 'Tiềm năng B'
  }
  return texts[type] || type
}

const getPotentialLevelColor = (level: string) => {
  const colors: Record<string, string> = {
    high: 'green',
    medium: 'orange',
    low: 'red'
  }
  return colors[level] || 'default'
}

const getPotentialLevelText = (level: string) => {
  const texts: Record<string, string> = {
    high: 'Tiềm năng cao',
    medium: 'Tiềm năng trung bình',
    low: 'Tiềm năng thấp'
  }
  return texts[level] || level
}

const getStatusColor = (status: string) => {
  const colors: Record<string, string> = {
    active: 'green',
    passive: 'orange',
    not_interested: 'red'
  }
  return colors[status] || 'default'
}

const getStatusText = (status: string) => {
  const texts: Record<string, string> = {
    active: 'Đang hoạt động',
    passive: 'Thụ động',
    not_interested: 'Không quan tâm'
  }
  return texts[status] || status
}

const formatDate = (date: Date) => {
  return new Date(date).toLocaleDateString('vi-VN')
}

// Search timeout
const searchTimeout = ref<number>()

// Lifecycle
onMounted(() => {
  talentPoolStore.fetchCandidates()
})

onUnmounted(() => {
  if (searchTimeout.value) {
    clearTimeout(searchTimeout.value)
  }
})

// Set page title
useHead({
  title: 'Kho tiềm năng - HR Management System'
})
</script>

<style scoped>
.talent-pool {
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


.filter-card {
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 16px;
}

.filter-container {
  padding: 0;
}

.filter-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.filter-label {
  font-size: 12px;
  font-weight: 500;
  color: #666;
  margin: 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.filter-actions {
  display: flex;
  align-items: flex-end;
  height: 100%;
  padding-top: 20px;
}

.active-filters {
  padding-top: 16px;
  margin-top: 16px;
  border-top: 1px solid #f0f0f0;
}

.active-filters-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.active-filters-title {
  font-size: 12px;
  font-weight: 500;
  color: #666;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.active-filters-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.table-card :deep(.ant-card-body), .filter-card :deep(.ant-card-body) {
    padding: 16px;
}
.table-card {
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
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
  display: flex;
  align-items: center;
}

.candidate-position {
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

  .filter-actions {
    padding-top: 0;
    justify-content: flex-start;
  }

  .active-filters-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
}
</style>
