<template>
  <div class="settings-table-wrapper">
    <!-- Header -->
    <div class="content-header">
      <div class="header-top">
        <div class="header-left">
          <h2>{{ title }}</h2>
        </div>
        <div class="header-actions">
          <a-dropdown>
            <a-button type="primary" @click="$emit('add')">
              <PlusOutlined />
              Thêm mới
              <DownOutlined />
            </a-button>
          </a-dropdown>
        </div>
      </div>
      <p class="content-description">{{ description }}</p>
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
        :columns="columns"
        :data-source="dataSource"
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
              <a-button type="link" size="small" @click="$emit('edit', record.id)">
                <EditOutlined />
              </a-button>
              <a-button type="link" size="small" danger @click="$emit('delete', record.id)">
                <DeleteOutlined />
              </a-button>
            </a-space>
          </template>
        </template>
      </a-table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  DownOutlined,
  SearchOutlined
} from '@ant-design/icons-vue'

interface Props {
  title: string
  description: string
  columns: any[]
  dataSource: any[]
  loading?: boolean
  pagination?: any
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
  pagination: () => ({
    current: 1,
    pageSize: 25,
    total: 0,
    showSizeChanger: true,
    showQuickJumper: true,
    showTotal: (total: number) => `Tổng: ${total} bản ghi`,
    pageSizeOptions: ['10', '25', '50', '100']
  })
})

const emit = defineEmits<{
  add: []
  edit: [id: any]
  delete: [id: any]
}>()

const searchText = ref('')

// Row selection
const selectedRowKeys = ref<any[]>([])
const rowSelection = computed(() => ({
  selectedRowKeys: selectedRowKeys.value,
  onChange: (keys: any[]) => {
    selectedRowKeys.value = keys
  }
}))

const paginationConfig = computed(() => props.pagination)
</script>

<style scoped>
.settings-table-wrapper {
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
</style>
