<template>
  <div class="job-positions">
    <!-- Header -->
    <div class="page-header">
      <div class="header-content">
        <div class="header-left">
          <h1 class="page-title">Vị trí công việc</h1>
          <p class="page-subtitle">Quản lý các vị trí công việc mà bạn cần tuyển dụng</p>
        </div>
        <div class="header-actions">
          <a-button type="primary" @click="showPositionModal = true">
            <PlusOutlined />
            Thêm mới
          </a-button>
        </div>
      </div>
    </div>

    <!-- Search -->
    <div class="search-section">
      <a-row :gutter="[16, 16]">
        <a-col :xs="24" :sm="12" :lg="8">
          <a-input
            v-model:value="searchText"
            placeholder="Tìm kiếm nhanh trong danh sách"
            allow-clear
          >
            <template #prefix>
              <SearchOutlined />
            </template>
          </a-input>
        </a-col>
      </a-row>
    </div>

    <!-- Table -->
    <div class="table-section">
      <a-table
        :columns="jobPositionColumns"
        :data-source="jobPositions"
        :pagination="paginationConfig"
        :row-selection="rowSelection"
        :loading="loading"
        class="settings-table"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'status'">
            <a-tag color="green">
              <span class="status-dot">•</span>
              Đang sử dụng
            </a-tag>
          </template>
          <template v-if="column.key === 'actions'">
            <a-space>
              <a-button type="link" size="small" @click="editPosition(record.id)">
                <EditOutlined />
              </a-button>
              <a-button type="link" size="small" danger @click="deletePosition(record.id)">
                <DeleteOutlined />
              </a-button>
            </a-space>
          </template>
        </template>
      </a-table>
    </div>

    <!-- Modals -->
    <JobPositionModal
      v-model:visible="showPositionModal"
      @success="handlePositionSuccess"
    />
  </div>
</template>

<script setup lang="ts">
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  SearchOutlined
} from '@ant-design/icons-vue'
import { ref, computed, onMounted, defineAsyncComponent } from 'vue'
import { Modal, message } from 'ant-design-vue'

// Set page title
useHead({
  title: 'Vị trí công việc - HR Management System'
})

// Modal components
const JobPositionModal = defineAsyncComponent(() => import('../../../components/modals/JobPositionModal.vue'))

// Reactive data
const showPositionModal = ref(false)
const searchText = ref('')
const loading = ref(false)

// Table configuration
const jobPositionColumns = [
  { title: 'Mã vị trí', key: 'code', dataIndex: 'code', width: 120 },
  { title: 'Tên vị trí', key: 'name', dataIndex: 'name', width: 200 },
  { title: 'Phòng ban', key: 'department', dataIndex: 'department', width: 150 },
  { title: 'Cấp bậc', key: 'level', dataIndex: 'level', width: 120 },
  { title: 'Kỹ năng yêu cầu', key: 'skills', dataIndex: 'skills', width: 200 },
  { title: 'Trạng thái', key: 'status', dataIndex: 'status', width: 120 },
  { title: 'Thao tác', key: 'actions', width: 100 }
]

// Pagination config
const paginationConfig = {
  current: 1,
  pageSize: 25,
  total: 12,
  showSizeChanger: true,
  showQuickJumper: true,
  showTotal: (total: number, range: [number, number]) =>
    `Tổng: ${total} bản ghi`,
  pageSizeOptions: ['10', '25', '50', '100']
}

// Row selection
const selectedRowKeys = ref<any[]>([])
const rowSelection = computed(() => ({
  selectedRowKeys: selectedRowKeys.value,
  onChange: (keys: any[]) => {
    selectedRowKeys.value = keys
  }
}))

// Job positions data
const jobPositions = ref([
  { id: 1, code: 'CHT', name: 'Cửa hàng trưởng', department: 'Kinh doanh', level: 'Manager', skills: 'Quản lý, Bán hàng', status: 'active' },
  { id: 2, code: 'GDVP', name: 'Giám đốc văn phòng', department: 'Hành chính', level: 'Director', skills: 'Quản lý, Lãnh đạo', status: 'active' },
  { id: 3, code: 'KTBH', name: 'Kế toán bán hàng', department: 'Kế toán', level: 'Senior', skills: 'Kế toán, Excel', status: 'active' },
  { id: 4, code: 'KTSX', name: 'Nhân viên Kế toán sản xuất', department: 'Kế toán', level: 'Mid', skills: 'Kế toán, Sản xuất', status: 'active' },
  { id: 5, code: 'KTT', name: 'Kế toán trưởng', department: 'Kế toán', level: 'Manager', skills: 'Kế toán, Quản lý', status: 'active' },
  { id: 6, code: 'KTTH', name: 'Nhân viên Kế toán tổng hợp', department: 'Kế toán', level: 'Mid', skills: 'Kế toán, Tổng hợp', status: 'active' },
  { id: 7, code: 'LT', name: 'Lễ tân', department: 'Hành chính', level: 'Junior', skills: 'Giao tiếp, Tiếng Anh', status: 'active' },
  { id: 8, code: 'NVBH', name: 'Nhân viên bảo hành', department: 'Kỹ thuật', level: 'Mid', skills: 'Kỹ thuật, Sửa chữa', status: 'active' },
  { id: 9, code: 'NVBT', name: 'Nhân viên Bảo trì Máy móc', department: 'Kỹ thuật', level: 'Mid', skills: 'Kỹ thuật, Bảo trì', status: 'active' },
  { id: 10, code: 'NVCM', name: 'Nhân viên IT', department: 'IT', level: 'Mid', skills: 'Lập trình, Hệ thống', status: 'active' },
  { id: 11, code: 'NVGH', name: 'Nhân viên giao hàng', department: 'Vận chuyển', level: 'Junior', skills: 'Lái xe, Giao hàng', status: 'active' },
  { id: 12, code: 'NVHCTH', name: 'Nhân viên hành chính tổng hợp', department: 'Hành chính', level: 'Mid', skills: 'Hành chính, Tổng hợp', status: 'active' }
])

// Methods
const editPosition = (id: number) => {
  console.log('Edit position:', id)
}

const deletePosition = (id: number) => {
  Modal.confirm({
    title: 'Xác nhận xóa',
    content: 'Bạn có chắc chắn muốn xóa vị trí này?',
    okText: 'Xóa',
    okType: 'danger',
    cancelText: 'Hủy',
    onOk: () => {
      // Delete position logic
      message.success('Đã xóa vị trí')
    }
  })
}

// Modal success handlers
const handlePositionSuccess = () => {
  showPositionModal.value = false
  message.success('Thêm vị trí công việc thành công')
  // Refresh data
}

// Lifecycle
onMounted(() => {
  // Load job positions data
})

</script>

<style scoped>
.job-positions {
  padding: 0;
}

.page-header {
  margin-bottom: 24px;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.header-left {
  display: flex;
  flex-direction: column;
}

.header-actions {
  display: flex;
  gap: 8px;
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

.search-section {
  margin-bottom: 16px;
  padding: 16px;
  background: #fafafa;
  border-radius: 8px;
}

.table-section {
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.settings-table {
  border-radius: 8px;
}

.settings-table :deep(.ant-table-thead > tr > th) {
  background: #fafafa;
  font-weight: 600;
  color: #262626;
}

.settings-table :deep(.ant-table-tbody > tr > td) {
  border-bottom: 1px solid #f0f0f0;
}

.status-dot {
  color: #52c41a;
  font-weight: bold;
  margin-right: 4px;
}

/* Responsive */
@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    gap: 16px;
  }
}
</style>
