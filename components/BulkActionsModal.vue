<template>
  <a-modal
    v-model:open="modalVisible"
    :title="modalTitle"
    width="500px"
    :confirm-loading="loading"
    @ok="submitForm"
    @cancel="cancelForm"
  >
    <div class="bulk-actions-content">
      <!-- Change Status -->
      <div v-if="actionType === 'changeStatus'" class="action-section">
        <a-alert
          :message="`Thay đổi trạng thái cho ${selectedCount} ứng viên`"
          type="info"
          show-icon
          class="mb-4"
        />

        <a-form layout="vertical">
          <a-form-item label="Trạng thái mới" required>
            <a-select
              v-model:value="formData.status"
              placeholder="Chọn trạng thái"
              style="width: 100%"
            >
              <a-select-option value="under_review">Đang xem xét</a-select-option>
              <a-select-option value="interviewed">Đã phỏng vấn</a-select-option>
              <a-select-option value="hired">Đã tuyển</a-select-option>
              <a-select-option value="rejected">Từ chối</a-select-option>
            </a-select>
          </a-form-item>

          <a-form-item label="Ghi chú">
            <a-textarea
              v-model:value="formData.notes"
              placeholder="Nhập ghi chú (tùy chọn)"
              :rows="3"
            />
          </a-form-item>
        </a-form>
      </div>

      <!-- Send Email -->
      <div v-if="actionType === 'sendEmail'" class="action-section">
        <a-alert
          :message="`Gửi email cho ${selectedCount} ứng viên`"
          type="info"
          show-icon
          class="mb-4"
        />

        <a-form layout="vertical">
          <a-form-item label="Mẫu email" required>
            <a-select
              v-model:value="formData.emailTemplate"
              placeholder="Chọn mẫu email"
              style="width: 100%"
            >
              <a-select-option value="interview_invitation">Mời phỏng vấn</a-select-option>
              <a-select-option value="application_confirmation">Xác nhận ứng tuyển</a-select-option>
              <a-select-option value="rejection">Thông báo từ chối</a-select-option>
              <a-select-option value="custom">Email tùy chỉnh</a-select-option>
            </a-select>
          </a-form-item>

          <a-form-item v-if="formData.emailTemplate === 'custom'" label="Tiêu đề" required>
            <a-input v-model:value="formData.emailSubject" placeholder="Nhập tiêu đề email" />
          </a-form-item>

          <a-form-item v-if="formData.emailTemplate === 'custom'" label="Nội dung" required>
            <a-textarea
              v-model:value="formData.emailContent"
              placeholder="Nhập nội dung email"
              :rows="6"
            />
          </a-form-item>

          <a-form-item label="Gửi ngay">
            <a-switch v-model:checked="formData.sendImmediately" />
            <span class="ml-2 text-gray-500">
              {{ formData.sendImmediately ? 'Gửi ngay lập tức' : 'Lên lịch gửi sau' }}
            </span>
          </a-form-item>

          <a-form-item v-if="!formData.sendImmediately" label="Thời gian gửi">
            <a-date-picker
              v-model:value="formData.scheduledDate"
              show-time
              style="width: 100%"
              placeholder="Chọn thời gian gửi"
            />
          </a-form-item>
        </a-form>
      </div>

      <!-- Add to Talent Pool -->
      <div v-if="actionType === 'addToTalentPool'" class="action-section">
        <a-alert
          :message="`Thêm ${selectedCount} ứng viên vào kho tiềm năng`"
          type="info"
          show-icon
          class="mb-4"
        />

        <a-form layout="vertical">
          <a-form-item label="Mức độ tiềm năng" required>
            <a-select
              v-model:value="formData.potentialLevel"
              placeholder="Chọn mức độ tiềm năng"
              style="width: 100%"
            >
              <a-select-option value="HIGH">Cao</a-select-option>
              <a-select-option value="MEDIUM">Trung bình</a-select-option>
              <a-select-option value="LOW">Thấp</a-select-option>
            </a-select>
          </a-form-item>

          <a-form-item label="Ghi chú">
            <a-textarea
              v-model:value="formData.notes"
              placeholder="Nhập ghi chú về tiềm năng"
              :rows="3"
            />
          </a-form-item>
        </a-form>
      </div>

      <!-- Add Tags -->
      <div v-if="actionType === 'addTags'" class="action-section">
        <a-alert
          :message="`Thêm tag cho ${selectedCount} ứng viên`"
          type="info"
          show-icon
          class="mb-4"
        />

        <a-form layout="vertical">
          <a-form-item label="Tags" required>
            <a-select
              v-model:value="formData.tags"
              mode="tags"
              placeholder="Nhập hoặc chọn tags"
              style="width: 100%"
            >
              <a-select-option value="Senior">Senior</a-select-option>
              <a-select-option value="Remote">Remote</a-select-option>
              <a-select-option value="Full-time">Full-time</a-select-option>
              <a-select-option value="Part-time">Part-time</a-select-option>
              <a-select-option value="Vue.js Expert">Vue.js Expert</a-select-option>
              <a-select-option value="Team Lead">Team Lead</a-select-option>
            </a-select>
          </a-form-item>
        </a-form>
      </div>
    </div>
  </a-modal>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { message } from 'ant-design-vue'
import { useFormModal } from '../composables/useModal'

interface Props {
  visible: boolean
  selectedCount: number
  actionType: string
}

interface Emits {
  (e: 'update:visible', value: boolean): void
  (e: 'success'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

// Define form data type based on action type
interface BulkActionFormData {
  status?: string
  notes?: string
  emailTemplate?: string
  emailSubject?: string
  emailContent?: string
  sendImmediately?: boolean
  scheduledDate?: any
  potentialLevel?: string
  tags?: string[]
}

const initialFormData: BulkActionFormData = {
  status: '',
  notes: '',
  emailTemplate: '',
  emailSubject: '',
  emailContent: '',
  sendImmediately: true,
  scheduledDate: null,
  potentialLevel: '',
  tags: []
}

const { visible, loading, formData, show, hide, handleSubmit: submitForm, handleCancel: cancelForm } = useFormModal(initialFormData, async (data) => {
  // Handle form submission based on action type
  await handleBulkAction(data)
})

const modalVisible = computed({
  get: () => props.visible,
  set: (value) => emit('update:visible', value)
})

const modalTitle = computed(() => {
  const titles: Record<string, string> = {
    changeStatus: 'Thay đổi trạng thái',
    sendEmail: 'Gửi email',
    addToTalentPool: 'Thêm vào kho tiềm năng',
    addTags: 'Thêm tags'
  }
  return titles[props.actionType] || 'Thao tác hàng loạt'
})

const handleBulkAction = async (data: BulkActionFormData) => {
  try {
    // TODO: Implement bulk actions based on actionType
    switch (props.actionType) {
      case 'changeStatus':
        await handleChangeStatus(data)
        break
      case 'sendEmail':
        await handleSendEmail(data)
        break
      case 'addToTalentPool':
        await handleAddToTalentPool(data)
        break
      case 'addTags':
        await handleAddTags(data)
        break
    }

    message.success('Thao tác thành công!')
    emit('success')

  } catch (error) {
    console.error('Bulk action error:', error)
    message.error('Có lỗi xảy ra trong quá trình thực hiện')
    throw error // Re-throw to let useFormModal handle it
  }
}

const handleChangeStatus = async (data: BulkActionFormData) => {
  // TODO: Implement status change
  console.log('Changing status to:', data.status)
  console.log('Notes:', data.notes)
}

const handleSendEmail = async (data: BulkActionFormData) => {
  // TODO: Implement email sending
  console.log('Sending email:', data.emailTemplate)
  console.log('Send immediately:', data.sendImmediately)
}

const handleAddToTalentPool = async (data: BulkActionFormData) => {
  // TODO: Implement add to talent pool
  console.log('Adding to talent pool with level:', data.potentialLevel)
}

const handleAddTags = async (data: BulkActionFormData) => {
  // TODO: Implement add tags
  console.log('Adding tags:', data.tags)
}
</script>

<style scoped>
.bulk-actions-content {
  padding: 16px 0;
}

.action-section {
  min-height: 200px;
}
</style>
