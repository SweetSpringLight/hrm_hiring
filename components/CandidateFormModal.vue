<template>
  <a-modal
    v-model:open="modalVisible"
    title="Thêm ứng viên"
    width="1200px"
    :footer="null"
    @cancel="handleCancel"
  >
    <div class="candidate-form">
      <!-- CV Upload Section -->
      <div class="cv-upload-section mb-6">
        <a-upload-dragger
          v-model:file-list="cvFiles"
          :before-upload="beforeUpload"
          :remove="removeFile"
          accept=".doc,.docx,.pdf,.jpg,.jpeg,.png"
          :max-count="1"
        >
          <p class="ant-upload-drag-icon">
            <InboxOutlined />
          </p>
          <p class="ant-upload-text">Kéo thả hoặc bấm vào đây để tải CV lên</p>
          <p class="ant-upload-hint">
            Chấp nhận file .doc, .docx, .pdf, .jpg, .jpeg, .png (Dung lượng &lt; 15 Mb)
          </p>
        </a-upload-dragger>
      </div>

      <a-form
        ref="formRef"
        :model="formData"
        :rules="rules"
        layout="vertical"
        @finish="handleSubmit"
      >
        <!-- Personal Information Section -->
        <FormSection title="Thông tin cá nhân">

          <a-row :gutter="[16, 16]">
            <a-col :span="4">
              <div class="avatar-section">
                <a-upload
                  :show-upload-list="false"
                  :before-upload="beforeAvatarUpload"
                  @change="handleAvatarChange"
                >
                  <a-avatar :size="80" :src="formData.avatar">
                    <template #icon>
                      <UserOutlined />
                    </template>
                  </a-avatar>
                </a-upload>
                <p class="avatar-label">Ảnh</p>
              </div>
            </a-col>

            <a-col :span="20">
              <a-row :gutter="[16, 16]">
                <a-col :span="12">
                  <a-form-item label="Họ và tên" name="fullName" required>
                    <a-input
                      v-model:value="formData.fullName"
                      placeholder="Nhập họ và tên"
                    />
                  </a-form-item>
                </a-col>

                <a-col :span="6">
                  <a-form-item label="Ngày sinh" name="dateOfBirth">
                    <a-date-picker
                      v-model:value="formData.dateOfBirth"
                      placeholder="dd/MM/yyyy"
                      format="DD/MM/YYYY"
                      style="width: 100%"
                    />
                  </a-form-item>
                </a-col>

                <a-col :span="6">
                  <a-form-item label="Giới tính" name="gender">
                    <a-select
                      v-model:value="formData.gender"
                      placeholder="Chọn giới tính"
                    >
                      <a-select-option value="male">Nam</a-select-option>
                      <a-select-option value="female">Nữ</a-select-option>
                      <a-select-option value="other">Khác</a-select-option>
                    </a-select>
                  </a-form-item>
                </a-col>

                <a-col :span="6">
                  <a-form-item label="Khu vực" name="region">
                    <a-select
                      v-model:value="formData.region"
                      placeholder="Chọn giá trị"
                    >
                      <a-select-option value="hanoi">Hà Nội</a-select-option>
                      <a-select-option value="hcm">TP. Hồ Chí Minh</a-select-option>
                      <a-select-option value="danang">Đà Nẵng</a-select-option>
                      <a-select-option value="other">Khác</a-select-option>
                    </a-select>
                  </a-form-item>
                </a-col>

                <a-col :span="6">
                  <a-form-item label="Số điện thoại" name="phone">
                    <a-input
                      v-model:value="formData.phone"
                      placeholder="Nhập số điện thoại"
                    />
                  </a-form-item>
                </a-col>

                <a-col :span="6">
                  <a-form-item label="Email" name="email">
                    <a-input
                      v-model:value="formData.email"
                      placeholder="Nhập Email"
                    />
                  </a-form-item>
                </a-col>

                <a-col :span="12">
                  <a-form-item label="Địa chỉ" name="address">
                    <a-input
                      v-model:value="formData.address"
                      placeholder="Nhập địa chỉ"
                    />
                  </a-form-item>
                </a-col>
              </a-row>
            </a-col>
          </a-row>
        </FormSection>

        <!-- Education Section -->
        <FormSection title="HỌC VẤN">

          <div v-for="(education, index) in formData.education" :key="index" class="education-item">
            <a-row :gutter="[16, 16]">
              <a-col :span="8">
                <a-form-item :label="index === 0 ? 'Trình độ đào tạo' : ''" :name="['education', index, 'degree']">
                  <a-input
                    v-model:value="education.degree"
                    placeholder="Nhập trình độ đào tạo"
                  >
                    <template v-if="index === 0" #suffix>
                      <PlusOutlined />
                    </template>
                  </a-input>
                </a-form-item>
              </a-col>

              <a-col :span="8">
                <a-form-item :label="index === 0 ? 'Nơi đào tạo' : ''" :name="['education', index, 'institution']">
                  <a-input
                    v-model:value="education.institution"
                    placeholder="Nhập nơi đào tạo"
                  >
                    <template v-if="index === 0" #suffix>
                      <PlusOutlined />
                    </template>
                  </a-input>
                </a-form-item>
              </a-col>

              <a-col :span="8">
                <a-form-item :label="index === 0 ? 'Chuyên ngành' : ''" :name="['education', index, 'major']">
                  <a-input
                    v-model:value="education.major"
                    placeholder="Nhập chuyên ngành"
                  >
                    <template v-if="index === 0" #suffix>
                      <PlusOutlined />
                    </template>
                  </a-input>
                </a-form-item>
              </a-col>
            </a-row>
          </div>

          <a-button type="link" @click="addEducation">
            <PlusOutlined />
            Thêm học vấn
          </a-button>
        </FormSection>

        <!-- Application Details Section -->
        <div class="form-section">
          <div class="section-header">
            <h3>Thông tin ứng tuyển</h3>
          </div>

          <a-row :gutter="[16, 16]">
            <a-col :span="6">
              <a-form-item label="Ngày ứng tuyển" name="appliedDate" required>
                <a-date-picker
                  v-model:value="formData.appliedDate"
                  placeholder="dd/MM/yyyy"
                  format="DD/MM/YYYY"
                  style="width: 100%"
                />
              </a-form-item>
            </a-col>

            <a-col :span="6">
              <a-form-item label="Nguồn ứng viên" name="source">
                <a-select
                  v-model:value="formData.source"
                  placeholder="Chọn nguồn ứng viên"
                >
                  <a-select-option value="linkedin">LinkedIn</a-select-option>
                  <a-select-option value="website">Website</a-select-option>
                  <a-select-option value="referral">Giới thiệu</a-select-option>
                  <a-select-option value="other">Khác</a-select-option>
                </a-select>
              </a-form-item>
            </a-col>

            <a-col :span="6">
              <a-form-item label="Nhân sự khai thác" name="recruiter">
                <a-select
                  v-model:value="formData.recruiter"
                  placeholder="Chọn nhân sự khai thác"
                >
                  <a-select-option value="hr1">Nguyễn Văn A</a-select-option>
                  <a-select-option value="hr2">Trần Thị B</a-select-option>
                </a-select>
              </a-form-item>
            </a-col>

            <a-col :span="6">
              <a-form-item label="Cộng tác viên" name="collaborator">
                <a-select
                  v-model:value="formData.collaborator"
                  placeholder="Chọn cộng tác viên"
                >
                  <a-select-option value="col1">Cộng tác viên 1</a-select-option>
                  <a-select-option value="col2">Cộng tác viên 2</a-select-option>
                </a-select>
              </a-form-item>
            </a-col>
          </a-row>

          <a-row :gutter="[16, 16]">
            <a-col :span="12">
              <a-checkbox v-model:checked="formData.addToTalentPool">
                Thêm nhanh người tham chiếu vào kho ứng viên
              </a-checkbox>
            </a-col>

            <a-col :span="12">
              <a-button type="link" @click="addReferrer">
                <PlusOutlined />
                Thêm người giới thiệu
              </a-button>
            </a-col>
          </a-row>
        </div>

        <!-- Recent Work Section -->
        <div class="form-section">
          <div class="section-header">
            <h3>Kinh nghiệm làm việc</h3>
          </div>

          <a-row :gutter="[16, 16]">
            <a-col :span="12">
              <a-form-item label="Nơi làm việc gần đây" name="recentWorkplace">
                <a-input
                  v-model:value="formData.recentWorkplace"
                  placeholder="Nhập nơi làm việc gần đây"
                />
              </a-form-item>
            </a-col>
          </a-row>

          <a-button type="link" @click="addWorkExperience">
            <PlusOutlined />
            Thêm kinh nghiệm làm việc
          </a-button>
        </div>

        <!-- Work Experience Items -->
        <div v-for="(work, index) in formData.workExperience" :key="index" class="work-experience-item">
          <a-row :gutter="[16, 16]">
            <a-col :span="8">
              <a-form-item :label="index === 0 ? 'Nơi làm việc' : ''" :name="['workExperience', index, 'company']">
                <a-input
                  v-model:value="work.company"
                  placeholder="Nhập nơi làm việc"
                />
              </a-form-item>
            </a-col>

            <a-col :span="4">
              <a-form-item :label="index === 0 ? 'Thời gian' : ''" :name="['workExperience', index, 'startDate']">
                <a-date-picker
                  v-model:value="work.startDate"
                  placeholder="MM/yyyy"
                  picker="month"
                  style="width: 100%"
                />
              </a-form-item>
            </a-col>

            <a-col :span="4">
              <a-form-item :name="['workExperience', index, 'endDate']">
                <a-date-picker
                  v-model:value="work.endDate"
                  placeholder="MM/yyyy"
                  picker="month"
                  style="width: 100%"
                />
              </a-form-item>
            </a-col>

            <a-col :span="8">
              <a-form-item :label="index === 0 ? 'Vị trí công việc' : ''" :name="['workExperience', index, 'position']">
                <a-input
                  v-model:value="work.position"
                  placeholder="Nhập vị trí công việc"
                />
              </a-form-item>
            </a-col>
          </a-row>

          <a-row :gutter="[16, 16]">
            <a-col :span="24">
              <a-form-item :label="index === 0 ? 'Mô tả công việc' : ''" :name="['workExperience', index, 'description']">
                <a-textarea
                  v-model:value="work.description"
                  placeholder="Nhập mô tả công việc"
                  :rows="3"
                />
              </a-form-item>
            </a-col>
          </a-row>
        </div>
      </a-form>
    </div>

    <!-- Footer -->
    <template #footer>
      <div class="modal-footer">
        <a-button @click="handleCancel">
          Hủy
        </a-button>
        <a-button type="primary" @click="handleSubmit" :loading="loading">
          Lưu
        </a-button>
      </div>
    </template>
  </a-modal>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { message } from 'ant-design-vue'
import {
  InboxOutlined,
  UserOutlined,
  PlusOutlined
} from '@ant-design/icons-vue'
import type { FormInstance } from 'ant-design-vue'
import { useCandidateListStore } from '../stores/candidate-list.store'
import FormSection from './FormSection.vue'
import type { Candidate } from '../types'

// Define form data type
interface CandidateFormData {
  fullName: string
  dateOfBirth: any
  gender: string
  region: string
  phone: string
  email: string
  address: string
  avatar: string
  appliedDate: any
  source: string
  recruiter: string
  collaborator: string
  addToTalentPool: boolean
  recentWorkplace: string
  education: Array<{
    degree: string
    institution: string
    major: string
  }>
  workExperience: Array<{
    company: string
    startDate: any
    endDate: any
    position: string
    description: string
  }>
}

interface Props {
  visible: boolean
}

interface Emits {
  (e: 'update:visible', value: boolean): void
  (e: 'success'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const candidateStore = useCandidateListStore()

// Form ref
const formRef = ref<FormInstance>()

// Loading state
const loading = ref(false)

// CV files
const cvFiles = ref([])

// Form data
const formData = reactive<CandidateFormData>({
  fullName: '',
  dateOfBirth: undefined,
  gender: '',
  region: '',
  phone: '',
  email: '',
  address: '',
  avatar: '',
  appliedDate: undefined,
  source: '',
  recruiter: '',
  collaborator: '',
  addToTalentPool: false,
  recentWorkplace: '',
  education: [
    {
      degree: '',
      institution: '',
      major: ''
    }
  ],
  workExperience: [
    {
      company: '',
      startDate: undefined,
      endDate: undefined,
      position: '',
      description: ''
    }
  ]
})

// Form validation rules
const rules: Record<string, any[]> = {
  fullName: [
    { required: true, message: 'Vui lòng nhập họ và tên', trigger: 'blur' }
  ],
  appliedDate: [
    { required: true, message: 'Vui lòng chọn ngày ứng tuyển', trigger: 'change' }
  ],
  email: [
    { type: 'email', message: 'Email không hợp lệ', trigger: 'blur' }
  ],
  phone: [
    { pattern: /^[0-9+\-\s()]+$/, message: 'Số điện thoại không hợp lệ', trigger: 'blur' }
  ]
}

// Computed
const modalVisible = computed({
  get: () => props.visible,
  set: (value) => emit('update:visible', value)
})

// Methods
const beforeUpload = (file: File) => {
  const isValidType = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'image/jpeg', 'image/jpg', 'image/png'].includes(file.type)
  const isLt15M = file.size / 1024 / 1024 < 15

  if (!isValidType) {
    message.error('Chỉ chấp nhận file .doc, .docx, .pdf, .jpg, .jpeg, .png!')
    return false
  }
  if (!isLt15M) {
    message.error('File phải nhỏ hơn 15MB!')
    return false
  }
  return false // Prevent auto upload
}

const removeFile = () => {
  cvFiles.value = []
}

const beforeAvatarUpload = (file: File) => {
  const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png'
  if (!isJpgOrPng) {
    message.error('Chỉ chấp nhận file JPG/PNG!')
    return false
  }
  const isLt2M = file.size / 1024 / 1024 < 2
  if (!isLt2M) {
    message.error('Ảnh phải nhỏ hơn 2MB!')
    return false
  }
  return false
}

const handleAvatarChange = (info: any) => {
  if (info.file.status === 'done') {
    formData.avatar = info.file.response?.url || ''
  }
}

const addEducation = () => {
  formData.education.push({
    degree: '',
    institution: '',
    major: ''
  })
}

const addWorkExperience = () => {
  formData.workExperience.push({
    company: '',
    startDate: undefined as any,
    endDate: undefined as any,
    position: '',
    description: ''
  })
}

const addReferrer = () => {
  // TODO: Implement referrer functionality
  message.info('Chức năng thêm người giới thiệu sẽ được phát triển')
}

const handleSubmit = async () => {
  try {
    await formRef.value?.validate()
    loading.value = true

    // Transform form data to match store structure
    const candidateData: Omit<Candidate, 'id' | 'createdAt' | 'updatedAt'> = {
      personalInfo: {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        mobile: formData.phone,
        avatar: formData.avatar,
        dateOfBirth: formData.dateOfBirth ? new Date(formData.dateOfBirth) : undefined,
        gender: formData.gender,
        address: formData.address,
        educationDegree: formData.education[0]?.degree || '',
        educationPlace: formData.education[0]?.institution || '',
        educationMajor: formData.education[0]?.major || '',
        workPlaceRecent: formData.recentWorkplace,
        attractivePersonnel: ''
      },
      applicationInfo: {
        position: '', // Will be set when applying for specific position
        department: '',
        appliedDate: formData.appliedDate ? new Date(formData.appliedDate) : new Date(),
        source: formData.source,
        status: 'applied' as any,
        currentStage: '',
        rating: 0,
        recruitmentRound: '',
        recruitmentCampaign: '',
        jobTitle: '',
        jobPosting: '',
        roundLabel: ''
      },
      documents: {
        cv: (cvFiles.value[0] as any)?.name || ''
      },
      skills: [],
      experience: formData.workExperience.map(work => ({
        id: Date.now().toString() + Math.random(),
        company: work.company,
        position: work.position,
        startDate: work.startDate ? new Date(work.startDate) : new Date(),
        endDate: work.endDate ? new Date(work.endDate) : new Date(),
        description: work.description,
        achievements: []
      })),
      education: formData.education.map(edu => ({
        id: Date.now().toString() + Math.random(),
        degree: edu.degree,
        institution: edu.institution,
        major: edu.major,
        field: edu.major,
        startDate: new Date(),
        endDate: new Date()
      })),
      tags: [],
      notes: ''
    }

    await candidateStore.addCandidate(candidateData)

    message.success('Thêm ứng viên thành công!')
    emit('success')
    handleCancel()

  } catch (error) {
    console.error('Error adding candidate:', error)
    message.error('Có lỗi xảy ra khi thêm ứng viên')
  } finally {
    loading.value = false
  }
}

const handleCancel = () => {
  // Reset form
  Object.assign(formData, {
    fullName: '',
    dateOfBirth: undefined,
    gender: '',
    region: '',
    phone: '',
    email: '',
    address: '',
    avatar: '',
    appliedDate: undefined,
    source: '',
    recruiter: '',
    collaborator: '',
    addToTalentPool: false,
    recentWorkplace: '',
    education: [{ degree: '', institution: '', major: '' }],
    workExperience: [{ company: '', startDate: undefined, endDate: undefined, position: '', description: '' }]
  })

  cvFiles.value = []
  formRef.value?.resetFields()
  emit('update:visible', false)
}
</script>

<script lang="ts">
export default {
  name: 'CandidateFormModal'
}
</script>

<style scoped>
.candidate-form {
  max-height: 70vh;
  overflow-y: auto;
}

.form-section {
  margin-bottom: 24px;
  padding: 16px;
  border: 1px solid #f0f0f0;
  border-radius: 8px;
  background-color: #fafafa;
}

.section-header {
  margin-bottom: 16px;
}

.section-header h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #262626;
}

.avatar-section {
  text-align: center;
}

.avatar-label {
  margin-top: 8px;
  font-size: 12px;
  color: #8c8c8c;
}

.education-item,
.work-experience-item {
  margin-bottom: 16px;
  padding: 12px;
  border: 1px solid #e8e8e8;
  border-radius: 6px;
  background-color: #fff;
}

.cv-upload-section {
  border: 2px dashed #d9d9d9;
  border-radius: 8px;
  padding: 16px;
  text-align: center;
  background-color: #fafafa;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

/* Responsive */
@media (max-width: 768px) {
  .candidate-form {
    max-height: 60vh;
  }

  .form-section {
    padding: 12px;
  }
}
</style>