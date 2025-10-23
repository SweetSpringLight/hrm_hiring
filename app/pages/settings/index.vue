<template>
  <div class="settings">
    <!-- Header -->
    <div class="page-header">
      <div class="header-content">
        <div class="header-left">
          <h1 class="page-title">Thiết lập hệ thống</h1>
          <p class="page-subtitle">Cấu hình và quản lý hệ thống tuyển dụng</p>
        </div>
      </div>
    </div>

    <!-- Settings Container with Sidebar -->
    <div class="settings-container">
      <!-- Settings Sidebar -->
      <div class="settings-sidebar">
        <div class="sidebar-section">
          <h3 class="section-title">DANH MỤC</h3>
          <a-menu
            v-model:selectedKeys="selectedKeys"
            mode="inline"
            class="settings-menu"
            @click="handleMenuClick"
          >
            <a-menu-item key="industries">
              <template #icon>
                <BankOutlined />
              </template>
              Ngành nghề
            </a-menu-item>
            <a-menu-item key="education-levels">
              <template #icon>
                <BookOutlined />
              </template>
              Trình độ đào tạo
            </a-menu-item>
            <a-menu-item key="candidate-tags">
              <template #icon>
                <TagOutlined />
              </template>
              Thẻ ứng viên
            </a-menu-item>
            <a-menu-item key="potential-types">
              <template #icon>
                <StarOutlined />
              </template>
              Loại tiềm năng
            </a-menu-item>
            <a-menu-item key="rejection-reasons">
              <template #icon>
                <CloseCircleOutlined />
              </template>
              Lý do loại ứng viên
            </a-menu-item>
          </a-menu>
        </div>

        <div class="sidebar-section">
          <h3 class="section-title">MẪU EMAIL</h3>
          <a-menu
            v-model:selectedKeys="selectedKeys"
            mode="inline"
            class="settings-menu"
            @click="handleMenuClick"
          >
            <a-menu-item key="email-templates">
              <template #icon>
                <CheckCircleOutlined />
              </template>
              Mẫu email
            </a-menu-item>
          </a-menu>
        </div>

      </div>

      <!-- Settings Content -->
      <div class="settings-content">

        <!-- Industries -->
        <div v-if="selectedKeys[0] === 'industries'" class="content-section">
          <div class="content-header">
            <div class="header-top">
              <div class="header-left">
                <h2>Ngành nghề</h2>
              </div>
              <div class="header-actions">
                <a-button type="primary" @click="showIndustryModal = true">
                  <PlusOutlined />
                  Thêm mới
                </a-button>
              </div>
            </div>
            <p class="content-description">Quản lý danh mục các ngành nghề trong hệ thống</p>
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
              :columns="industryColumns"
              :data-source="industries"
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
                    <a-button type="link" size="small" @click="editIndustry(record.id)">
                      <EditOutlined />
                    </a-button>
                    <a-button type="link" size="small" danger @click="deleteIndustry(record.id)">
                      <DeleteOutlined />
                    </a-button>
                  </a-space>
                </template>
              </template>
            </a-table>
          </div>
        </div>

        <!-- Candidate Tags -->
        <div v-if="selectedKeys[0] === 'candidate-tags'" class="content-section">
          <div class="content-header">
            <div class="header-top">
              <div class="header-left">
                <h2>Thẻ ứng viên</h2>
              </div>
              <div class="header-actions">
                <a-button type="primary" @click="showTagModal = true">
                  <PlusOutlined />
                  Thêm mới
                </a-button>
              </div>
            </div>
            <p class="content-description">Quản lý các thẻ phân loại ứng viên</p>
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
              :columns="tagColumns"
              :data-source="candidateTags"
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
                    <a-button type="link" size="small" @click="editTag(record.id)">
                      <EditOutlined />
                    </a-button>
                    <a-button type="link" size="small" danger @click="deleteTag(record.id)">
                      <DeleteOutlined />
                    </a-button>
                  </a-space>
                </template>
              </template>
            </a-table>
          </div>
        </div>


        <!-- Education Levels -->
        <div v-if="selectedKeys[0] === 'education-levels'" class="content-section">
          <div class="content-header">
            <div class="header-top">
              <div class="header-left">
                <h2>Trình độ đào tạo</h2>
              </div>
              <div class="header-actions">
                <a-button type="primary" @click="showEducationModal = true">
                  <PlusOutlined />
                  Thêm mới
                </a-button>
              </div>
            </div>
            <p class="content-description">Quản lý các mức độ học vấn và chứng chỉ</p>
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
              :columns="educationColumns"
              :data-source="educationLevels"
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
                    <a-button type="link" size="small" @click="editEducation(record.id)">
                      <EditOutlined />
                    </a-button>
                    <a-button type="link" size="small" danger @click="deleteEducation(record.id)">
                      <DeleteOutlined />
                    </a-button>
                  </a-space>
                </template>
              </template>
            </a-table>
          </div>
        </div>



        <!-- Potential Types -->
        <div v-if="selectedKeys[0] === 'potential-types'" class="content-section">
          <div class="content-header">
            <div class="header-top">
              <div class="header-left">
                <h2>Loại tiềm năng</h2>
              </div>
              <div class="header-actions">
                <a-button type="primary" @click="showPotentialTypeModal = true">
                  <PlusOutlined />
                  Thêm mới
                </a-button>
              </div>
            </div>
            <p class="content-description">Quản lý các loại tiềm năng của ứng viên</p>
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
              :columns="potentialTypeColumns"
              :data-source="potentialTypes"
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
                    <a-button type="link" size="small" @click="editPotentialType(record.id)">
                      <EditOutlined />
                    </a-button>
                    <a-button type="link" size="small" danger @click="deletePotentialType(record.id)">
                      <DeleteOutlined />
                    </a-button>
                  </a-space>
                </template>
              </template>
            </a-table>
          </div>
        </div>

        <!-- Rejection Reasons -->
        <div v-if="selectedKeys[0] === 'rejection-reasons'" class="content-section">
          <div class="content-header">
            <div class="header-top">
              <div class="header-left">
                <h2>Lý do loại ứng viên</h2>
              </div>
              <div class="header-actions">
                <a-button type="primary" @click="showRejectionReasonModal = true">
                  <PlusOutlined />
                  Thêm mới
                </a-button>
              </div>
            </div>
            <p class="content-description">Quản lý các lý do từ chối ứng viên</p>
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
              :columns="rejectionReasonColumns"
              :data-source="rejectionReasons"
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
                    <a-button type="link" size="small" @click="editRejectionReason(record.id)">
                      <EditOutlined />
                    </a-button>
                    <a-button type="link" size="small" danger @click="deleteRejectionReason(record.id)">
                      <DeleteOutlined />
                    </a-button>
                  </a-space>
                </template>
              </template>
            </a-table>
          </div>
        </div>



        <!-- Email Templates -->
        <div v-if="selectedKeys[0] === 'email-templates'" class="content-section">
          <div class="content-header">
            <div class="header-top">
              <div class="header-left">
                <h2>Mẫu email</h2>
              </div>
              <div class="header-actions">
                <a-button type="primary" @click="showEmailTemplateModal = true">
                  <PlusOutlined />
                  Thêm mẫu
                </a-button>
              </div>
            </div>
            <p class="content-description">Quản lý các mẫu email tự động cho các tình huống khác nhau</p>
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
              :columns="emailTemplateColumns"
              :data-source="emailTemplates"
              :pagination="paginationConfig"
              :row-selection="rowSelection"
              :loading="loading"
              class="settings-table"
            >
              <template #bodyCell="{ column, record }">
                <template v-if="column.key === 'type'">
                  <a-tag :color="getEmailTypeColor(record.type)">
                    {{ getEmailTypeText(record.type) }}
                  </a-tag>
                </template>
                <template v-if="column.key === 'status'">
                  <a-switch
                    v-model:checked="record.active"
                    @change="toggleEmailTemplate(record.id, record.active)"
                  />
                </template>
                <template v-if="column.key === 'actions'">
                  <a-space>
                    <a-button type="link" size="small" @click="previewEmailTemplate(record.id)">
                      <EyeOutlined />
                    </a-button>
                    <a-button type="link" size="small" @click="editEmailTemplate(record.id)">
                      <EditOutlined />
                    </a-button>
                    <a-button type="link" size="small" @click="testEmailTemplate(record.id)">
                      <SendOutlined />
                    </a-button>
                    <a-button type="link" size="small" @click="duplicateEmailTemplate(record.id)">
                      <CopyOutlined />
                    </a-button>
                    <a-button type="link" size="small" danger @click="deleteEmailTemplate(record.id)">
                      <DeleteOutlined />
                    </a-button>
                  </a-space>
                </template>
              </template>
            </a-table>
          </div>
        </div>

        <!-- Default content when no menu is selected -->
        <div v-if="!selectedKeys[0]" class="content-section">
          <div class="content-header">
            <h2>Chào mừng đến với Thiết lập</h2>
            <p>Chọn một danh mục từ menu bên trái để bắt đầu quản lý hệ thống</p>
          </div>
          <a-row :gutter="[24, 24]">

            <a-col :xs="24" :sm="12" :lg="8">
              <a-card class="quick-access-card" hoverable @click="selectedKeys = ['industries']">
                <template #title>
                  <BankOutlined class="card-icon" />
                  Ngành nghề
                </template>
                <p>Quản lý danh mục ngành nghề</p>
                <div class="card-stats">
                  <span class="stat-item">
                    <strong>8</strong> ngành
                  </span>
                  <span class="stat-item">
                    <strong>5</strong> đang sử dụng
                  </span>
                </div>
              </a-card>
            </a-col>

            <a-col :xs="24" :sm="12" :lg="8">
              <a-card class="quick-access-card" hoverable @click="selectedKeys = ['candidate-tags']">
                <template #title>
                  <TagOutlined class="card-icon" />
                  Thẻ ứng viên
                </template>
                <p>Quản lý các thẻ phân loại ứng viên</p>
                <div class="card-stats">
                  <span class="stat-item">
                    <strong>12</strong> thẻ
                  </span>
                  <span class="stat-item">
                    <strong>8</strong> đang sử dụng
                  </span>
                </div>
              </a-card>
            </a-col>
          </a-row>
        </div>
      </div>
    </div>


    <!-- Modals -->
    <IndustryModal
      v-model:visible="showIndustryModal"
      @success="handleIndustrySuccess"
    />

    <CandidateTagModal
      v-model:visible="showTagModal"
      @success="handleTagSuccess"
    />

    <EducationLevelModal
      v-model:visible="showEducationModal"
      @success="handleEducationSuccess"
    />

    <PotentialTypeModal
      v-model:visible="showPotentialTypeModal"
      @success="handlePotentialTypeSuccess"
    />

    <RejectionReasonModal
      v-model:visible="showRejectionReasonModal"
      @success="handleRejectionReasonSuccess"
    />

    <EmailTemplateModal
      v-model:visible="showEmailTemplateModal"
      @success="handleEmailTemplateSuccess"
    />
  </div>
</template>

<script setup lang="ts">
import {
  AppstoreOutlined,
  BankOutlined,
  BookOutlined,
  TagOutlined,
  StarOutlined,
  CloseCircleOutlined,
  CheckCircleOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  CopyOutlined,
  SearchOutlined,
  SendOutlined
} from '@ant-design/icons-vue'
import { ref, computed, onMounted, defineAsyncComponent } from 'vue'
import { useSettingsStore } from '../../../stores/settings.store'
import { Modal, message } from 'ant-design-vue'
import { storeToRefs } from 'pinia'
// import SettingsTable from '../../../components/SettingsTable.vue'
// Modal components
const IndustryModal = defineAsyncComponent(() => import('../../../components/modals/IndustryModal.vue'))
const CandidateTagModal = defineAsyncComponent(() => import('../../../components/modals/CandidateTagModal.vue'))
const EducationLevelModal = defineAsyncComponent(() => import('../../../components/modals/EducationLevelModal.vue'))
const PotentialTypeModal = defineAsyncComponent(() => import('../../../components/modals/PotentialTypeModal.vue'))
const RejectionReasonModal = defineAsyncComponent(() => import('../../../components/modals/RejectionReasonModal.vue'))
const EmailTemplateModal = defineAsyncComponent(() => import('../../../components/modals/EmailTemplateModal.vue'))

const settingsStore = useSettingsStore()

// Reactive data
const selectedKeys = ref<string[]>([])
const showIndustryModal = ref(false)
const showTagModal = ref(false)
const showEducationModal = ref(false)
const showPotentialTypeModal = ref(false)
const showRejectionReasonModal = ref(false)
const showEmailTemplateModal = ref(false)

// Table configuration
const searchText = ref('')
const loading = ref(false)


const industryColumns = [
  { title: 'Tên ngành', key: 'name', dataIndex: 'name', width: 200 },
  { title: 'Mô tả', key: 'description', dataIndex: 'description', width: 300 },
  { title: 'Phân loại', key: 'category', dataIndex: 'category', width: 150 },
  { title: 'Trạng thái', key: 'status', dataIndex: 'status', width: 120 },
  { title: 'Thao tác', key: 'actions', width: 100 }
]

const tagColumns = [
  { title: 'Tên thẻ', key: 'name', dataIndex: 'name', width: 200 },
  { title: 'Màu sắc', key: 'color', dataIndex: 'color', width: 120 },
  { title: 'Danh mục', key: 'category', dataIndex: 'category', width: 150 },
  { title: 'Số lần sử dụng', key: 'usage', dataIndex: 'usage', width: 120 },
  { title: 'Trạng thái', key: 'status', dataIndex: 'status', width: 120 },
  { title: 'Thao tác', key: 'actions', width: 100 }
]

const educationColumns = [
  { title: 'Tên trình độ', key: 'name', dataIndex: 'name', width: 200 },
  { title: 'Mô tả', key: 'description', dataIndex: 'description', width: 300 },
  { title: 'Loại bằng cấp', key: 'degreeType', dataIndex: 'degreeType', width: 150 },
  { title: 'Trạng thái', key: 'status', dataIndex: 'status', width: 120 },
  { title: 'Thao tác', key: 'actions', width: 100 }
]

const potentialTypeColumns = [
  { title: 'Tên loại tiềm năng', key: 'name', dataIndex: 'name', width: 200 },
  { title: 'Mô tả', key: 'description', dataIndex: 'description', width: 300 },
  { title: 'Tiêu chí đánh giá', key: 'criteria', dataIndex: 'criteria', width: 200 },
  { title: 'Trạng thái', key: 'status', dataIndex: 'status', width: 120 },
  { title: 'Thao tác', key: 'actions', width: 100 }
]

const rejectionReasonColumns = [
  { title: 'Tên lý do', key: 'name', dataIndex: 'name', width: 200 },
  { title: 'Danh mục', key: 'category', dataIndex: 'category', width: 150 },
  { title: 'Mô tả', key: 'description', dataIndex: 'description', width: 300 },
  { title: 'Trạng thái', key: 'status', dataIndex: 'status', width: 120 },
  { title: 'Thao tác', key: 'actions', width: 100 }
]

// Pagination config
const paginationConfig = {
  current: 1,
  pageSize: 25,
  total: 6,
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


const industries = ref([
  { id: 1, name: 'Công nghệ thông tin', description: 'Lĩnh vực phát triển phần mềm và công nghệ', category: 'Kỹ thuật', status: 'active' },
  { id: 2, name: 'Tài chính ngân hàng', description: 'Dịch vụ tài chính và ngân hàng', category: 'Tài chính', status: 'active' },
  { id: 3, name: 'Y tế chăm sóc sức khỏe', description: 'Dịch vụ y tế và chăm sóc sức khỏe', category: 'Y tế', status: 'active' },
  { id: 4, name: 'Giáo dục đào tạo', description: 'Dịch vụ giáo dục và đào tạo', category: 'Giáo dục', status: 'active' },
  { id: 5, name: 'Bán lẻ thương mại', description: 'Kinh doanh bán lẻ và thương mại', category: 'Thương mại', status: 'active' }
])

const candidateTags = ref([
  { id: 1, name: 'Tiềm năng cao', color: 'green', category: 'Đánh giá', usage: 15, status: 'active' },
  { id: 2, name: 'Chuyên gia kỹ thuật', color: 'blue', category: 'Kỹ năng', usage: 8, status: 'active' },
  { id: 3, name: 'Lãnh đạo', color: 'purple', category: 'Vị trí', usage: 12, status: 'active' },
  { id: 4, name: 'Mới tốt nghiệp', color: 'orange', category: 'Kinh nghiệm', usage: 20, status: 'active' },
  { id: 5, name: 'Kinh nghiệm cao', color: 'red', category: 'Kinh nghiệm', usage: 6, status: 'active' }
])

const educationLevels = ref([
  { id: 1, name: 'Cử nhân', description: 'Bằng đại học 4 năm', degreeType: 'Đại học', status: 'active' },
  { id: 2, name: 'Thạc sĩ', description: 'Bằng sau đại học', degreeType: 'Sau đại học', status: 'active' },
  { id: 3, name: 'Tiến sĩ', description: 'Bằng tiến sĩ', degreeType: 'Sau đại học', status: 'active' },
  { id: 4, name: 'Cao đẳng', description: 'Bằng cao đẳng 3 năm', degreeType: 'Cao đẳng', status: 'active' },
  { id: 5, name: 'Trung cấp', description: 'Bằng trung cấp chuyên nghiệp', degreeType: 'Trung cấp', status: 'active' }
])

const potentialTypes = ref([
  { id: 1, name: 'Tiềm năng cao', description: 'Ứng viên có tiềm năng phát triển mạnh', criteria: 'Đánh giá dựa trên kỹ năng và kinh nghiệm', status: 'active' },
  { id: 2, name: 'Tiềm năng trung bình', description: 'Ứng viên có tiềm năng phát triển ổn định', criteria: 'Đánh giá dựa trên khả năng học hỏi', status: 'active' },
  { id: 3, name: 'Tiềm năng thấp', description: 'Ứng viên có tiềm năng phát triển hạn chế', criteria: 'Đánh giá dựa trên mức độ phù hợp', status: 'active' },
  { id: 4, name: 'Tiềm năng đặc biệt', description: 'Ứng viên có năng lực đặc biệt', criteria: 'Đánh giá dựa trên tài năng đặc biệt', status: 'active' }
])

const rejectionReasons = ref([
  { id: 1, name: 'Không đáp ứng yêu cầu kỹ thuật', category: 'Kỹ thuật', description: 'Thiếu kỹ năng kỹ thuật cần thiết', status: 'active' },
  { id: 2, name: 'Kinh nghiệm không phù hợp', category: 'Kinh nghiệm', description: 'Kinh nghiệm làm việc không đáp ứng yêu cầu', status: 'active' },
  { id: 3, name: 'Mức lương không thỏa thuận', category: 'Tài chính', description: 'Không thống nhất về mức lương', status: 'active' },
  { id: 4, name: 'Không phù hợp văn hóa', category: 'Văn hóa', description: 'Không phù hợp với văn hóa công ty', status: 'active' },
  { id: 5, name: 'Thiếu động lực', category: 'Thái độ', description: 'Thiếu động lực và cam kết', status: 'active' }
])


const emailTemplates = ref([
  {
    id: 1,
    name: 'Xác nhận ứng tuyển',
    type: 'application_confirmation',
    active: true,
    createdAt: '2024-01-15',
    subject: 'Xác nhận nhận đơn ứng tuyển',
    variables: ['{{candidate_name}}', '{{position_title}}', '{{company_name}}', '{{application_date}}', '{{next_steps}}']
  },
  {
    id: 2,
    name: 'Mời phỏng vấn',
    type: 'interview_invitation',
    active: true,
    createdAt: '2024-01-10',
    subject: 'Mời tham gia phỏng vấn',
    variables: ['{{candidate_name}}', '{{interview_date}}', '{{interviewer_name}}', '{{location}}', '{{preparation_notes}}']
  },
  {
    id: 3,
    name: 'Mời phỏng vấn lại',
    type: 're_interview_invitation',
    active: true,
    createdAt: '2024-01-08',
    subject: 'Mời tham gia vòng phỏng vấn tiếp theo',
    variables: ['{{candidate_name}}', '{{previous_feedback}}', '{{next_round_date}}', '{{updated_requirements}}']
  },
  {
    id: 4,
    name: 'Thông báo từ chối',
    type: 'candidate_rejection',
    active: true,
    createdAt: '2024-01-05',
    subject: 'Thông báo kết quả ứng tuyển',
    variables: ['{{candidate_name}}', '{{position_title}}', '{{feedback}}', '{{future_opportunities}}']
  },
  {
    id: 5,
    name: 'Mời ứng tuyển lại',
    type: 're_application_invitation',
    active: false,
    createdAt: '2024-01-01',
    subject: 'Mời ứng tuyển cho vị trí mới',
    variables: ['{{candidate_name}}', '{{new_position}}', '{{application_process}}', '{{timeline}}']
  },
  {
    id: 6,
    name: 'Application Confirmation',
    type: 'application_confirmation',
    active: true,
    createdAt: '2024-01-12',
    subject: 'Application Received Confirmation',
    variables: ['{{candidate_name}}', '{{position_title}}', '{{company_name}}', '{{application_date}}', '{{next_steps}}']
  }
])


// Email template columns
const emailTemplateColumns = [
  { title: 'Tên mẫu', key: 'name', dataIndex: 'name', width: 200 },
  { title: 'Loại', key: 'type', dataIndex: 'type', width: 200 },
  { title: 'Trạng thái', key: 'status', dataIndex: 'active', width: 120 },
  { title: 'Ngày tạo', key: 'createdAt', dataIndex: 'createdAt', width: 150 },
  { title: 'Thao tác', key: 'actions', width: 150 }
]


// Methods
const handleMenuClick = ({ key }: { key: string | number }) => {
  selectedKeys.value = [String(key)]
}



// Category methods

const editIndustry = (id: number) => {
  console.log('Edit industry:', id)
}

const deleteIndustry = (id: number) => {
  Modal.confirm({
    title: 'Xác nhận xóa',
    content: 'Bạn có chắc chắn muốn xóa ngành nghề này?',
    okText: 'Xóa',
    okType: 'danger',
    cancelText: 'Hủy',
    onOk: () => {
      message.success('Đã xóa ngành nghề')
    }
  })
}

const editLevel = (id: number) => {
  console.log('Edit level:', id)
}

const deleteLevel = (id: number) => {
  Modal.confirm({
    title: 'Xác nhận xóa',
    content: 'Bạn có chắc chắn muốn xóa cấp bậc này?',
    okText: 'Xóa',
    okType: 'danger',
    cancelText: 'Hủy',
    onOk: () => {
      message.success('Đã xóa cấp bậc')
    }
  })
}

const editTag = (id: number) => {
  console.log('Edit tag:', id)
}

const deleteTag = (id: number) => {
  Modal.confirm({
    title: 'Xác nhận xóa',
    content: 'Bạn có chắc chắn muốn xóa thẻ này?',
    okText: 'Xóa',
    okType: 'danger',
    cancelText: 'Hủy',
    onOk: () => {
      message.success('Đã xóa thẻ')
    }
  })
}

const editEducation = (id: number) => {
  console.log('Edit education:', id)
}

const deleteEducation = (id: number) => {
  Modal.confirm({
    title: 'Xác nhận xóa',
    content: 'Bạn có chắc chắn muốn xóa trình độ này?',
    okText: 'Xóa',
    okType: 'danger',
    cancelText: 'Hủy',
    onOk: () => {
      message.success('Đã xóa trình độ')
    }
  })
}


// Potential Type methods
const editPotentialType = (id: number) => {
  console.log('Edit potential type:', id)
}

const deletePotentialType = (id: number) => {
  Modal.confirm({
    title: 'Xác nhận xóa',
    content: 'Bạn có chắc chắn muốn xóa loại tiềm năng này?',
    okText: 'Xóa',
    okType: 'danger',
    cancelText: 'Hủy',
    onOk: () => {
      message.success('Đã xóa loại tiềm năng')
    }
  })
}

// Rejection Reason methods
const editRejectionReason = (id: number) => {
  console.log('Edit rejection reason:', id)
}

const deleteRejectionReason = (id: number) => {
  Modal.confirm({
    title: 'Xác nhận xóa',
    content: 'Bạn có chắc chắn muốn xóa lý do loại này?',
    okText: 'Xóa',
    okType: 'danger',
    cancelText: 'Hủy',
    onOk: () => {
      message.success('Đã xóa lý do loại')
    }
  })
}


// Email template methods
const getEmailTypeColor = (type: string) => {
  const colors: Record<string, string> = {
    application_confirmation: 'green',
    interview_invitation: 'blue',
    re_interview_invitation: 'cyan',
    candidate_rejection: 'red',
    re_application_invitation: 'orange'
  }
  return colors[type] || 'default'
}

const getEmailTypeText = (type: string) => {
  const texts: Record<string, string> = {
    application_confirmation: 'Xác nhận ứng tuyển',
    interview_invitation: 'Mời phỏng vấn',
    re_interview_invitation: 'Mời phỏng vấn lại',
    candidate_rejection: 'Từ chối ứng viên',
    re_application_invitation: 'Mời ứng tuyển lại'
  }
  return texts[type] || type
}

const toggleEmailTemplate = (id: number, active: boolean) => {
  console.log('Toggle email template:', id, active)
}

const previewEmailTemplate = (id: number) => {
  console.log('Preview email template:', id)
}

const editEmailTemplate = (id: number) => {
  console.log('Edit email template:', id)
}

const duplicateEmailTemplate = (id: number) => {
  console.log('Duplicate email template:', id)
  message.success('Đã sao chép mẫu email')
}

const deleteEmailTemplate = (id: number) => {
  Modal.confirm({
    title: 'Xác nhận xóa',
    content: 'Bạn có chắc chắn muốn xóa mẫu email này?',
    okText: 'Xóa',
    okType: 'danger',
    cancelText: 'Hủy',
    onOk: () => {
      message.success('Đã xóa mẫu email')
    }
  })
}

const testEmailTemplate = (id: number) => {
  console.log('Test email template:', id)
  message.success('Đã gửi email test')
}


// Modal success handlers
const handleIndustrySuccess = () => {
  showIndustryModal.value = false
  message.success('Thêm ngành nghề thành công')
  // Refresh data or add to list
}

const handleTagSuccess = () => {
  showTagModal.value = false
  message.success('Thêm thẻ ứng viên thành công')
  // Refresh data or add to list
}

const handleEducationSuccess = () => {
  showEducationModal.value = false
  message.success('Thêm trình độ đào tạo thành công')
  // Refresh data or add to list
}

const handlePotentialTypeSuccess = () => {
  showPotentialTypeModal.value = false
  message.success('Thêm loại tiềm năng thành công')
  // Refresh data or add to list
}

const handleRejectionReasonSuccess = () => {
  showRejectionReasonModal.value = false
  message.success('Thêm lý do loại ứng viên thành công')
  // Refresh data or add to list
}

const handleEmailTemplateSuccess = () => {
  showEmailTemplateModal.value = false
  message.success('Thêm mẫu email thành công')
  // Refresh data or add to list
}

// Lifecycle
onMounted(() => {
  // settingsStore.fetchSettings()
})

// Set page title
useHead({
  title: 'Thiết lập hệ thống - HR Management System'
})
</script>

<style scoped>
.settings {
  padding: 0;
}

.page-header {
  margin-bottom: 24px;
}

.settings-container {
  display: flex;
  gap: 24px;
  min-height: 600px;
}

.settings-sidebar {
  width: 280px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 24px 0;
  height: fit-content;
}

.sidebar-section {
  margin-bottom: 32px;
}

.section-title {
  font-size: 12px;
  font-weight: 600;
  color: #8c8c8c;
  text-transform: uppercase;
  margin: 0 0 16px 24px;
  letter-spacing: 0.5px;
}

.settings-menu {
  border-right: 0;
}

.settings-menu :deep(.ant-menu-item) {
  margin: 0;
  height: 40px;
  line-height: 40px;
  padding-left: 24px;
}

.settings-menu :deep(.ant-menu-item-selected) {
  background-color: #e6f7ff;
  color: #1890ff;
}

.settings-menu :deep(.ant-menu-item-selected::after) {
  display: none;
}

.settings-content {
  flex: 1;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 24px;
}

.content-section {
  min-height: 400px;
}

.content-header {
  margin-bottom: 24px;
}

.header-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.header-left h2 {
  font-size: 20px;
  font-weight: 600;
  margin: 0;
  color: #262626;
}

.header-actions {
  display: flex;
  gap: 8px;
  align-items: center;
}

.content-description {
  color: #8c8c8c;
  margin: 0;
  font-size: 14px;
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


.quick-access-card {
  height: 100%;
  cursor: pointer;
  transition: all 0.3s ease;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.quick-access-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

.card-icon {
  color: #1890ff;
  margin-right: 8px;
}

.card-stats {
  display: flex;
  gap: 16px;
  margin-top: 12px;
}

.stat-item {
  font-size: 14px;
  color: #8c8c8c;
}

.header-content {
  display: flex;
  align-items: flex-start;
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

.settings-nav {
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.settings-content {
  min-height: 400px;
}

.category-card {
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.tag-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.integration-card {
  text-align: center;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.integration-status {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.status-text {
  font-size: 12px;
  color: #8c8c8c;
}

/* Responsive */
@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    gap: 16px;
  }


  .settings-container {
    flex-direction: column;
  }

  .settings-sidebar {
    width: 100%;
    margin-bottom: 16px;
  }

  .settings-content {
    padding: 16px;
  }

  .card-stats {
    flex-direction: column;
    gap: 8px;
  }
}
</style>
