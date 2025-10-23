import { defineStore } from 'pinia'
import type { Candidate } from '../types'

// Define missing types locally
export interface Comment {
  id: string
  content: string
  author: string
  createdAt: Date
  isPrivate: boolean
}

export interface Document {
  id: string
  name: string
  type: string
  size: number
  url: string
  uploadedAt: Date
  uploadedBy: string
}

export interface Evaluation {
  id: string
  evaluator: string
  category: string
  score: number
  comments: string
  createdAt: Date
}

export interface ScheduleEvent {
  id: string
  title: string
  type: string
  startDate: Date
  endDate: Date
  location: string
  attendees: string[]
  status: string
  description: string
}

export interface Activity {
  id: string
  type: string
  description: string
  date: Date
  userId: string
}

export const useCandidateProfileStore = defineStore('candidateProfile', {
  state: () => ({
    currentCandidate: null as Candidate | null,
    activeTab: 'overview' as string,
    loading: false,
    error: null as string | null,
    comments: [] as Comment[],
    documents: [] as Document[],
    evaluations: [] as Evaluation[],
    schedule: [] as ScheduleEvent[],
    history: [] as Activity[]
  }),

  getters: {
    getCandidateStatus: (state) => {
      return state.currentCandidate?.applicationInfo.status || 'unknown'
    },

    getCurrentStage: (state) => {
      return state.currentCandidate?.applicationInfo.currentStage || 'unknown'
    },

    getCandidateRating: (state) => {
      return state.currentCandidate?.applicationInfo.rating || 0
    },

    getRecentComments: (state) => {
      return state.comments.slice(0, 5)
    },

    getRecentActivities: (state) => {
      return state.history.slice(0, 10)
    },

    getUpcomingSchedule: (state) => {
      const now = new Date()
      return state.schedule.filter((event: ScheduleEvent) => event.startDate > now)
    }
  },

  actions: {
    async fetchCandidateProfile(candidateId: string) {
      this.loading = true
      this.error = null

      try {
        // Get candidate data from candidate-list store
        const { useCandidateListStore } = await import('./candidate-list.store')
        const candidateListStore = useCandidateListStore()

        // Find the candidate in the list
        const candidate = candidateListStore.getCandidateById(candidateId)

        if (!candidate) {
          throw new Error('Candidate not found')
        }

        // Use the real candidate data from the list
        this.currentCandidate = candidate

        // Fetch related data
        await Promise.all([
          this.fetchComments(candidateId),
          this.fetchDocuments(candidateId),
          this.fetchEvaluations(candidateId),
          this.fetchSchedule(candidateId),
          this.fetchHistory(candidateId)
        ])

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to fetch candidate profile'
      } finally {
        this.loading = false
      }
    },

    async updateCandidateStatus(status: string) {
      if (!this.currentCandidate) return

      this.loading = true
      this.error = null

      try {
        // Update in candidate-list store
        const { useCandidateListStore } = await import('./candidate-list.store')
        const candidateListStore = useCandidateListStore()

        await candidateListStore.updateCandidate(this.currentCandidate.id, {
          applicationInfo: {
            ...this.currentCandidate.applicationInfo,
            status: status as any
          }
        })

        // Update local state
        this.currentCandidate.applicationInfo.status = status as any
        this.currentCandidate.updatedAt = new Date()

        // Add to history
        this.addActivity({
          id: Date.now().toString(),
          type: 'status_change',
          description: `Status changed to ${status}`,
          date: new Date(),
          userId: 'current-user'
        })

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to update status'
      } finally {
        this.loading = false
      }
    },

    async updateCandidateStage(stage: string) {
      if (!this.currentCandidate) return

      this.loading = true
      this.error = null

      try {
        // Update in candidate-list store
        const { useCandidateListStore } = await import('./candidate-list.store')
        const candidateListStore = useCandidateListStore()

        await candidateListStore.updateCandidate(this.currentCandidate.id, {
          applicationInfo: {
            ...this.currentCandidate.applicationInfo,
            currentStage: stage
          }
        })

        // Update local state
        this.currentCandidate.applicationInfo.currentStage = stage
        this.currentCandidate.updatedAt = new Date()

        // Add to history
        this.addActivity({
          id: Date.now().toString(),
          type: 'stage_change',
          description: `Moved to ${stage} stage`,
          date: new Date(),
          userId: 'current-user'
        })

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to update stage'
      } finally {
        this.loading = false
      }
    },

    async updateCandidateRating(rating: number) {
      if (!this.currentCandidate) return

      this.loading = true
      this.error = null

      try {
        // Update in candidate-list store
        const { useCandidateListStore } = await import('./candidate-list.store')
        const candidateListStore = useCandidateListStore()

        await candidateListStore.updateCandidate(this.currentCandidate.id, {
          applicationInfo: {
            ...this.currentCandidate.applicationInfo,
            rating: rating
          }
        })

        // Update local state
        this.currentCandidate.applicationInfo.rating = rating
        this.currentCandidate.updatedAt = new Date()

        // Add to history
        this.addActivity({
          id: Date.now().toString(),
          type: 'rating_update',
          description: `Rating updated to ${rating}/5`,
          date: new Date(),
          userId: 'current-user'
        })

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to update rating'
      } finally {
        this.loading = false
      }
    },

    async addTag(tag: string) {
      if (!this.currentCandidate) return

      this.loading = true
      this.error = null

      try {
        // Update in candidate-list store
        const { useCandidateListStore } = await import('./candidate-list.store')
        const candidateListStore = useCandidateListStore()

        if (!this.currentCandidate.tags.includes(tag)) {
          const updatedTags = [...this.currentCandidate.tags, tag]

          await candidateListStore.updateCandidate(this.currentCandidate.id, {
            tags: updatedTags
          })

          // Update local state
          this.currentCandidate.tags = updatedTags
          this.currentCandidate.updatedAt = new Date()
        }

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to add tag'
      } finally {
        this.loading = false
      }
    },

    async removeTag(tag: string) {
      if (!this.currentCandidate) return

      this.loading = true
      this.error = null

      try {
        // Update in candidate-list store
        const { useCandidateListStore } = await import('./candidate-list.store')
        const candidateListStore = useCandidateListStore()

        const updatedTags = this.currentCandidate.tags.filter((t: string) => t !== tag)

        await candidateListStore.updateCandidate(this.currentCandidate.id, {
          tags: updatedTags
        })

        // Update local state
        this.currentCandidate.tags = updatedTags
        this.currentCandidate.updatedAt = new Date()

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to remove tag'
      } finally {
        this.loading = false
      }
    },

    async addComment(comment: Omit<Comment, 'id' | 'createdAt'>) {
      if (!this.currentCandidate) return

      this.loading = true
      this.error = null

      try {
        // TODO: Replace with actual API call
        // const response = await $fetch(`/api/candidates/${this.currentCandidate.id}/comments`, {
        //   method: 'POST',
        //   body: comment
        // })

        const newComment: Comment = {
          ...comment,
          id: Date.now().toString(),
          createdAt: new Date()
        }

        this.comments.unshift(newComment)

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to add comment'
      } finally {
        this.loading = false
      }
    },

    async fetchComments(candidateId: string) {
      try {
        // TODO: Replace with actual API call
        // const response = await $fetch(`/api/candidates/${candidateId}/comments`)

        // Mock data
        this.comments = [
          {
            id: '1',
            content: 'Strong technical skills, good communication',
            author: 'HR Manager',
            createdAt: new Date('2024-01-16'),
            isPrivate: false
          },
          {
            id: '2',
            content: 'Passed technical interview with flying colors',
            author: 'Tech Lead',
            createdAt: new Date('2024-01-17'),
            isPrivate: false
          }
        ]

      } catch (error) {
        console.error('Failed to fetch comments:', error)
      }
    },

    async fetchDocuments(candidateId: string) {
      try {
        // TODO: Replace with actual API call
        // const response = await $fetch(`/api/candidates/${candidateId}/documents`)

        // Mock data
        this.documents = [
          {
            id: '1',
            name: 'CV - Nguyễn Văn A.pdf',
            type: 'application/pdf',
            size: 1024000,
            url: '/documents/cv-nguyen-van-a.pdf',
            uploadedAt: new Date('2024-01-15'),
            uploadedBy: 'candidate'
          },
          {
            id: '2',
            name: 'Cover Letter.pdf',
            type: 'application/pdf',
            size: 512000,
            url: '/documents/cover-letter.pdf',
            uploadedAt: new Date('2024-01-15'),
            uploadedBy: 'candidate'
          }
        ]

      } catch (error) {
        console.error('Failed to fetch documents:', error)
      }
    },

    async fetchEvaluations(candidateId: string) {
      try {
        // TODO: Replace with actual API call
        // const response = await $fetch(`/api/candidates/${candidateId}/evaluations`)

        // Mock data
        this.evaluations = [
          {
            id: '1',
            evaluator: 'HR Manager',
            category: 'Overall',
            score: 4,
            comments: 'Good candidate with strong potential',
            createdAt: new Date('2024-01-16')
          },
          {
            id: '2',
            evaluator: 'Tech Lead',
            category: 'Technical',
            score: 5,
            comments: 'Excellent technical skills',
            createdAt: new Date('2024-01-17')
          }
        ]

      } catch (error) {
        console.error('Failed to fetch evaluations:', error)
      }
    },

    async fetchSchedule(candidateId: string) {
      try {
        // TODO: Replace with actual API call
        // const response = await $fetch(`/api/candidates/${candidateId}/schedule`)

        // Mock data
        this.schedule = [
          {
            id: '1',
            title: 'Technical Interview',
            type: 'interview',
            startDate: new Date('2024-01-25T10:00:00'),
            endDate: new Date('2024-01-25T11:00:00'),
            location: 'Meeting Room A',
            attendees: ['Tech Lead', 'HR Manager'],
            status: 'scheduled',
            description: 'Technical skills assessment'
          }
        ]

      } catch (error) {
        console.error('Failed to fetch schedule:', error)
      }
    },

    async fetchHistory(candidateId: string) {
      try {
        // TODO: Replace with actual API call
        // const response = await $fetch(`/api/candidates/${candidateId}/history`)

        // Mock data
        this.history = [
          {
            id: '1',
            type: 'application_received',
            description: 'Application received',
            date: new Date('2024-01-15'),
            userId: 'system'
          },
          {
            id: '2',
            type: 'cv_reviewed',
            description: 'CV reviewed by HR',
            date: new Date('2024-01-16'),
            userId: 'hr-manager'
          },
          {
            id: '3',
            type: 'interview_scheduled',
            description: 'Technical interview scheduled',
            date: new Date('2024-01-17'),
            userId: 'hr-manager'
          }
        ]

      } catch (error) {
        console.error('Failed to fetch history:', error)
      }
    },

    setActiveTab(tab: string) {
      this.activeTab = tab
    },

    addActivity(activity: Activity) {
      this.history.unshift(activity)
    },

    clearError() {
      this.error = null
    }
  }
})
