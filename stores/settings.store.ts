import { defineStore } from 'pinia'
import type { JobPosition, EmailTemplate, WorkflowProcess, Category } from '~/types'

export const useSettingsStore = defineStore('settings', {
  state: () => ({
    categories: {
      jobPositions: [] as JobPosition[],
      industries: [] as Category[],
      levels: [] as Category[],
      educationLevels: [] as Category[],
      candidateTags: [] as Category[],
      potentialTypes: [] as Category[],
      rejectionReasons: [] as Category[]
    },
    emailTemplates: [] as EmailTemplate[],
    workflows: [] as WorkflowProcess[],
    loading: false,
    error: null as string | null,
    activeTab: 'categories' as string
  }),

  getters: {
    getJobPositionsByDepartment: (state) => (department: string) => {
      return state.categories.jobPositions.filter(position => position.department === department)
    },

    getActiveEmailTemplates: (state) => {
      return state.emailTemplates.filter(template => template.isActive)
    },

    getEmailTemplateByType: (state) => (type: string) => {
      return state.emailTemplates.find(template => template.type === type)
    },

    getActiveWorkflows: (state) => {
      return state.workflows.filter(workflow => workflow.isActive)
    },

    getCategoriesByType: (state) => (type: string) => {
      switch (type) {
        case 'industries':
          return state.categories.industries
        case 'levels':
          return state.categories.levels
        case 'educationLevels':
          return state.categories.educationLevels
        case 'candidateTags':
          return state.categories.candidateTags
        case 'potentialTypes':
          return state.categories.potentialTypes
        case 'rejectionReasons':
          return state.categories.rejectionReasons
        default:
          return []
      }
    }
  },

  actions: {
    async fetchJobPositions() {
      this.loading = true
      this.error = null

      try {
        // TODO: Replace with actual API call
        // const response = await $fetch('/api/settings/job-positions')

        // Mock data
        this.categories.jobPositions = [
          {
            id: '1',
            title: 'Frontend Developer',
            code: 'FE001',
            department: 'Engineering',
            team: 'Frontend Team',
            level: 'Senior',
            description: 'Develop user-facing features using modern frontend technologies',
            requiredSkills: ['Vue.js', 'TypeScript', 'CSS', 'HTML'],
            qualifications: ['Bachelor degree in Computer Science', '3+ years experience'],
            salaryRange: { min: 15000000, max: 25000000, currency: 'VND' },
            benefits: ['Health insurance', 'Flexible working hours', 'Remote work'],
            status: 'active',
            createdAt: new Date('2024-01-01'),
            updatedAt: new Date('2024-01-01')
          },
          {
            id: '2',
            title: 'Backend Developer',
            code: 'BE001',
            department: 'Engineering',
            team: 'Backend Team',
            level: 'Mid',
            description: 'Develop server-side applications and APIs',
            requiredSkills: ['Node.js', 'Python', 'PostgreSQL', 'REST API'],
            qualifications: ['Bachelor degree in Computer Science', '2+ years experience'],
            salaryRange: { min: 12000000, max: 20000000, currency: 'VND' },
            benefits: ['Health insurance', 'Flexible working hours', 'Learning budget'],
            status: 'active',
            createdAt: new Date('2024-01-01'),
            updatedAt: new Date('2024-01-01')
          }
        ]

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to fetch job positions'
      } finally {
        this.loading = false
      }
    },

    async fetchEmailTemplates() {
      this.loading = true
      this.error = null

      try {
        // TODO: Replace with actual API call
        // const response = await $fetch('/api/settings/email-templates')

        // Mock data
        this.emailTemplates = [
          {
            id: '1',
            name: 'Application Confirmation',
            type: 'application_confirmation' as any,
            subject: 'Thank you for your application - {{position_title}}',
            body: `
Dear {{candidate_name}},

Thank you for your interest in the {{position_title}} position at {{company_name}}.

We have received your application and will review it carefully. Our team will get back to you within 5-7 business days.

Best regards,
{{company_name}} HR Team
            `,
            variables: [
              { name: 'candidate_name', description: 'Candidate full name', example: 'Nguyễn Văn A' },
              { name: 'position_title', description: 'Job position title', example: 'Frontend Developer' },
              { name: 'company_name', description: 'Company name', example: 'Tech Company' }
            ],
            language: 'en',
            isActive: true,
            version: 1,
            createdAt: new Date('2024-01-01'),
            updatedAt: new Date('2024-01-01')
          },
          {
            id: '2',
            name: 'Interview Invitation',
            type: 'interview_invitation' as any,
            subject: 'Interview Invitation - {{position_title}}',
            body: `
Dear {{candidate_name}},

We are pleased to invite you for an interview for the {{position_title}} position.

Interview Details:
- Date: {{interview_date}}
- Time: {{interview_time}}
- Location: {{interview_location}}
- Duration: {{interview_duration}}

Please confirm your attendance by replying to this email.

Best regards,
{{company_name}} HR Team
            `,
            variables: [
              { name: 'candidate_name', description: 'Candidate full name', example: 'Nguyễn Văn A' },
              { name: 'position_title', description: 'Job position title', example: 'Frontend Developer' },
              { name: 'interview_date', description: 'Interview date', example: 'January 25, 2024' },
              { name: 'interview_time', description: 'Interview time', example: '10:00 AM' },
              { name: 'interview_location', description: 'Interview location', example: 'Meeting Room A' },
              { name: 'interview_duration', description: 'Interview duration', example: '1 hour' },
              { name: 'company_name', description: 'Company name', example: 'Tech Company' }
            ],
            language: 'en',
            isActive: true,
            version: 1,
            createdAt: new Date('2024-01-01'),
            updatedAt: new Date('2024-01-01')
          }
        ]

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to fetch email templates'
      } finally {
        this.loading = false
      }
    },

    async fetchWorkflows() {
      this.loading = true
      this.error = null

      try {
        // TODO: Replace with actual API call
        // const response = await $fetch('/api/settings/workflows')

        // Mock data
        this.workflows = [
          {
            id: '1',
            name: 'Standard Recruitment Process',
            description: 'Standard recruitment workflow for most positions',
            stages: [
              {
                id: '1',
                name: 'Application Review',
                type: 'application' as any,
                order: 1,
                requirements: [
                  { type: 'cv_review', description: 'CV must be reviewed', isRequired: true }
                ],
                assignees: ['hr-manager'],
                sla: 24,
                isRequired: true
              },
              {
                id: '2',
                name: 'Phone Screening',
                type: 'screening' as any,
                order: 2,
                requirements: [
                  { type: 'phone_interview', description: 'Phone interview completed', isRequired: true }
                ],
                assignees: ['hr-manager'],
                sla: 48,
                isRequired: true
              },
              {
                id: '3',
                name: 'Technical Interview',
                type: 'interview' as any,
                order: 3,
                requirements: [
                  { type: 'technical_assessment', description: 'Technical skills assessment', isRequired: true }
                ],
                assignees: ['tech-lead'],
                sla: 72,
                isRequired: true
              }
            ],
            transitions: [
              {
                id: '1',
                fromStage: '1',
                toStage: '2',
                conditions: [
                  { field: 'cv_score', operator: '>=', value: 7 }
                ],
                actions: [
                  { type: 'send_email', parameters: { template: 'interview_invitation' } }
                ],
                isAutomatic: false
              }
            ],
            automations: [
              {
                id: '1',
                trigger: { type: 'stage_completed', conditions: { stage: '1' } },
                action: { type: 'notify_assignee', parameters: { message: 'Application reviewed, ready for next stage' } },
                conditions: []
              }
            ],
            isActive: true,
            version: 1,
            createdAt: new Date('2024-01-01'),
            updatedAt: new Date('2024-01-01')
          }
        ]

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to fetch workflows'
      } finally {
        this.loading = false
      }
    },

    async fetchCategories() {
      try {
        // TODO: Replace with actual API call
        // const response = await $fetch('/api/settings/categories')

        // Mock data
        this.categories.industries = [
          { id: '1', name: 'Technology', type: 'industry' as any, subcategories: ['Software', 'Hardware', 'AI/ML'], weight: 1 },
          { id: '2', name: 'Finance', type: 'industry' as any, subcategories: ['Banking', 'Insurance', 'Fintech'], weight: 1 },
          { id: '3', name: 'Healthcare', type: 'industry' as any, subcategories: ['Pharmaceutical', 'Medical Devices'], weight: 1 }
        ]

        this.categories.levels = [
          { id: '1', name: 'Junior', type: 'level' as any, subcategories: [], weight: 1 },
          { id: '2', name: 'Mid-level', type: 'level' as any, subcategories: [], weight: 1 },
          { id: '3', name: 'Senior', type: 'level' as any, subcategories: [], weight: 1 },
          { id: '4', name: 'Lead', type: 'level' as any, subcategories: [], weight: 1 }
        ]

        this.categories.educationLevels = [
          { id: '1', name: 'High School', type: 'education' as any, subcategories: [], weight: 1 },
          { id: '2', name: 'Bachelor', type: 'education' as any, subcategories: [], weight: 1 },
          { id: '3', name: 'Master', type: 'education' as any, subcategories: [], weight: 1 },
          { id: '4', name: 'PhD', type: 'education' as any, subcategories: [], weight: 1 }
        ]

        this.categories.candidateTags = [
          { id: '1', name: 'Remote', type: 'tag' as any, subcategories: [], weight: 1 },
          { id: '2', name: 'Senior', type: 'tag' as any, subcategories: [], weight: 1 },
          { id: '3', name: 'Vue.js Expert', type: 'tag' as any, subcategories: [], weight: 1 },
          { id: '4', name: 'Team Lead', type: 'tag' as any, subcategories: [], weight: 1 }
        ]

        this.categories.potentialTypes = [
          { id: '1', name: 'High Potential', type: 'potential' as any, subcategories: [], weight: 1 },
          { id: '2', name: 'Medium Potential', type: 'potential' as any, subcategories: [], weight: 1 },
          { id: '3', name: 'Low Potential', type: 'potential' as any, subcategories: [], weight: 1 }
        ]

        this.categories.rejectionReasons = [
          { id: '1', name: 'Insufficient Experience', type: 'rejection' as any, subcategories: [], weight: 1 },
          { id: '2', name: 'Skills Mismatch', type: 'rejection' as any, subcategories: [], weight: 1 },
          { id: '3', name: 'Cultural Fit', type: 'rejection' as any, subcategories: [], weight: 1 },
          { id: '4', name: 'Salary Expectations', type: 'rejection' as any, subcategories: [], weight: 1 }
        ]

      } catch (error) {
        console.error('Failed to fetch categories:', error)
      }
    },

    async addJobPosition(position: Omit<JobPosition, 'id' | 'createdAt' | 'updatedAt'>) {
      this.loading = true
      this.error = null

      try {
        // TODO: Replace with actual API call
        // const response = await $fetch('/api/settings/job-positions', {
        //   method: 'POST',
        //   body: position
        // })

        const newPosition: JobPosition = {
          ...position,
          id: Date.now().toString(),
          createdAt: new Date(),
          updatedAt: new Date()
        }

        this.categories.jobPositions.push(newPosition)

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to add job position'
      } finally {
        this.loading = false
      }
    },

    async updateJobPosition(id: string, updates: Partial<JobPosition>) {
      this.loading = true
      this.error = null

      try {
        // TODO: Replace with actual API call
        // await $fetch(`/api/settings/job-positions/${id}`, {
        //   method: 'PUT',
        //   body: updates
        // })

        const index = this.categories.jobPositions.findIndex(p => p.id === id)
        if (index !== -1) {
          this.categories.jobPositions[index] = {
            ...this.categories.jobPositions[index],
            ...updates,
            updatedAt: new Date()
          }
        }

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to update job position'
      } finally {
        this.loading = false
      }
    },

    async deleteJobPosition(id: string) {
      this.loading = true
      this.error = null

      try {
        // TODO: Replace with actual API call
        // await $fetch(`/api/settings/job-positions/${id}`, {
        //   method: 'DELETE'
        // })

        this.categories.jobPositions = this.categories.jobPositions.filter(p => p.id !== id)

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to delete job position'
      } finally {
        this.loading = false
      }
    },

    async addEmailTemplate(template: Omit<EmailTemplate, 'id' | 'version' | 'createdAt' | 'updatedAt'>) {
      this.loading = true
      this.error = null

      try {
        // TODO: Replace with actual API call
        // const response = await $fetch('/api/settings/email-templates', {
        //   method: 'POST',
        //   body: template
        // })

        const newTemplate: EmailTemplate = {
          ...template,
          id: Date.now().toString(),
          version: 1,
          createdAt: new Date(),
          updatedAt: new Date()
        }

        this.emailTemplates.push(newTemplate)

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to add email template'
      } finally {
        this.loading = false
      }
    },

    async updateEmailTemplate(id: string, updates: Partial<EmailTemplate>) {
      this.loading = true
      this.error = null

      try {
        // TODO: Replace with actual API call
        // await $fetch(`/api/settings/email-templates/${id}`, {
        //   method: 'PUT',
        //   body: updates
        // })

        const index = this.emailTemplates.findIndex(t => t.id === id)
        if (index !== -1) {
          this.emailTemplates[index] = {
            ...this.emailTemplates[index],
            ...updates,
            version: this.emailTemplates[index].version + 1,
            updatedAt: new Date()
          }
        }

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to update email template'
      } finally {
        this.loading = false
      }
    },

    async testEmailTemplate(id: string, testData: any) {
      this.loading = true
      this.error = null

      try {
        // TODO: Replace with actual API call
        // await $fetch(`/api/settings/email-templates/${id}/test`, {
        //   method: 'POST',
        //   body: testData
        // })

        console.log('Testing email template:', id, testData)

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to test email template'
      } finally {
        this.loading = false
      }
    },

    setActiveTab(tab: string) {
      this.activeTab = tab
    },

    async refreshAllData() {
      await Promise.all([
        this.fetchJobPositions(),
        this.fetchEmailTemplates(),
        this.fetchWorkflows(),
        this.fetchCategories()
      ])
    }
  }
})
