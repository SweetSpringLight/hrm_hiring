import { defineStore } from 'pinia'
import type { InterviewSchedule, ScheduleFilters, CalendarView, TimeSlot } from '~/types'

export const useInterviewScheduleStore = defineStore('interviewSchedule', {
  state: () => ({
    interviews: [] as InterviewSchedule[],
    currentView: {
      type: 'month' as const,
      date: new Date()
    } as CalendarView,
    selectedDate: new Date(),
    filters: {
      interviewers: [],
      stages: [],
      status: [],
      dateRange: undefined
    } as ScheduleFilters,
    loading: false,
    error: null as string | null,
    selectedInterview: null as InterviewSchedule | null,
    availability: [] as TimeSlot[]
  }),

  getters: {
    getInterviewsByDate: (state) => (date: Date) => {
      const dateStr = date.toDateString()
      return state.interviews.filter(interview =>
        interview.scheduledDate.toDateString() === dateStr
      )
    },

    getUpcomingInterviews: (state) => {
      const now = new Date()
      return state.interviews
        .filter(interview => interview.scheduledDate > now)
        .sort((a, b) => a.scheduledDate.getTime() - b.scheduledDate.getTime())
    },

    getInterviewsByStatus: (state) => (status: string) => {
      return state.interviews.filter(interview => interview.status === status)
    },

    getInterviewsByStage: (state) => (stage: string) => {
      return state.interviews.filter(interview => interview.stage === stage)
    },

    getFilteredInterviews: (state) => {
      let filtered = [...state.interviews]

      if (state.filters.interviewers && state.filters.interviewers.length > 0) {
        filtered = filtered.filter(interview =>
          interview.interviewers.some(interviewer =>
            state.filters.interviewers!.includes(interviewer.id)
          )
        )
      }

      if (state.filters.stages && state.filters.stages.length > 0) {
        filtered = filtered.filter(interview =>
          state.filters.stages!.includes(interview.stage)
        )
      }

      if (state.filters.status && state.filters.status.length > 0) {
        filtered = filtered.filter(interview =>
          state.filters.status!.includes(interview.status)
        )
      }

      if (state.filters.dateRange) {
        filtered = filtered.filter(interview =>
          interview.scheduledDate >= state.filters.dateRange!.start &&
          interview.scheduledDate <= state.filters.dateRange!.end
        )
      }

      return filtered
    }
  },

  actions: {
    async fetchInterviews() {
      this.loading = true
      this.error = null

      try {
        // TODO: Replace with actual API call
        // const response = await $fetch('/api/interviews', {
        //   query: {
        //     startDate: this.currentView.date,
        //     endDate: this.getEndDate(),
        //     filters: this.filters
        //   }
        // })

        // Mock data
        const mockInterviews: InterviewSchedule[] = [
          {
            id: '1',
            candidateId: '1',
            candidate: {
              id: '1',
              personalInfo: {
                fullName: 'Nguyễn Văn A',
                email: 'nguyenvana@email.com',
                phone: '0123456789'
              },
              applicationInfo: {
                position: 'Frontend Developer',
                department: 'Engineering',
                appliedDate: new Date('2024-01-15'),
                source: 'LinkedIn',
                status: 'applied' as any,
                currentStage: 'CV Review',
                rating: 4
              },
              documents: { cv: 'cv.pdf' },
              skills: ['Vue.js', 'TypeScript'],
              experience: [],
              education: [],
              tags: [],
              notes: '',
              createdAt: new Date(),
              updatedAt: new Date()
            },
            position: 'Frontend Developer',
            stage: 'technical' as any,
            interviewers: [
              {
                id: '1',
                name: 'Tech Lead',
                email: 'techlead@company.com',
                role: 'Technical Lead',
                department: 'Engineering',
                availability: [],
                timezone: 'Asia/Ho_Chi_Minh'
              }
            ],
            scheduledDate: new Date('2024-01-25T10:00:00'),
            duration: 60,
            location: {
              type: 'physical',
              address: 'Meeting Room A',
              room: 'Room A'
            },
            status: 'scheduled' as any,
            meetingLink: undefined,
            roomId: 'room-a',
            notes: 'Technical skills assessment',
            reminders: [],
            feedback: undefined,
            createdAt: new Date('2024-01-20'),
            updatedAt: new Date('2024-01-20')
          }
        ]

        this.interviews = mockInterviews

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to fetch interviews'
      } finally {
        this.loading = false
      }
    },

    async scheduleInterview(interviewData: Omit<InterviewSchedule, 'id' | 'createdAt' | 'updatedAt'>) {
      this.loading = true
      this.error = null

      try {
        // TODO: Replace with actual API call
        // const response = await $fetch('/api/interviews', {
        //   method: 'POST',
        //   body: interviewData
        // })

        const newInterview: InterviewSchedule = {
          ...interviewData,
          id: Date.now().toString(),
          createdAt: new Date(),
          updatedAt: new Date()
        }

        this.interviews.push(newInterview)

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to schedule interview'
      } finally {
        this.loading = false
      }
    },

    async updateInterview(id: string, updates: Partial<InterviewSchedule>) {
      this.loading = true
      this.error = null

      try {
        // TODO: Replace with actual API call
        // const response = await $fetch(`/api/interviews/${id}`, {
        //   method: 'PUT',
        //   body: updates
        // })

        const index = this.interviews.findIndex(i => i.id === id)
        if (index !== -1) {
          this.interviews[index] = {
            ...this.interviews[index],
            ...updates,
            updatedAt: new Date()
          }
        }

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to update interview'
      } finally {
        this.loading = false
      }
    },

    async cancelInterview(id: string, reason?: string) {
      this.loading = true
      this.error = null

      try {
        // TODO: Replace with actual API call
        // await $fetch(`/api/interviews/${id}/cancel`, {
        //   method: 'POST',
        //   body: { reason }
        // })

        const index = this.interviews.findIndex(i => i.id === id)
        if (index !== -1) {
          this.interviews[index].status = 'cancelled' as any
          this.interviews[index].updatedAt = new Date()
        }

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to cancel interview'
      } finally {
        this.loading = false
      }
    },

    async rescheduleInterview(id: string, newDate: Date, newTime: string) {
      this.loading = true
      this.error = null

      try {
        // TODO: Replace with actual API call
        // await $fetch(`/api/interviews/${id}/reschedule`, {
        //   method: 'POST',
        //   body: { newDate, newTime }
        // })

        const index = this.interviews.findIndex(i => i.id === id)
        if (index !== -1) {
          this.interviews[index].scheduledDate = newDate
          this.interviews[index].status = 'rescheduled' as any
          this.interviews[index].updatedAt = new Date()
        }

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to reschedule interview'
      } finally {
        this.loading = false
      }
    },

    async sendInterviewInvite(id: string) {
      this.loading = true
      this.error = null

      try {
        // TODO: Replace with actual API call
        // await $fetch(`/api/interviews/${id}/send-invite`, {
        //   method: 'POST'
        // })

        console.log('Sending interview invite for:', id)

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to send interview invite'
      } finally {
        this.loading = false
      }
    },

    async sendReminder(id: string, reminderType: 'email' | 'sms' | 'push') {
      this.loading = true
      this.error = null

      try {
        // TODO: Replace with actual API call
        // await $fetch(`/api/interviews/${id}/send-reminder`, {
        //   method: 'POST',
        //   body: { type: reminderType }
        // })

        console.log('Sending reminder for:', id, 'type:', reminderType)

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to send reminder'
      } finally {
        this.loading = false
      }
    },

    async checkAvailability(interviewerIds: string[], date: Date, duration: number) {
      this.loading = true
      this.error = null

      try {
        // TODO: Replace with actual API call
        // const response = await $fetch('/api/interviews/availability', {
        //   query: {
        //     interviewerIds,
        //     date: date.toISOString(),
        //     duration
        //   }
        // })

        // Mock availability data
        this.availability = [
          {
            start: new Date(date.getFullYear(), date.getMonth(), date.getDate(), 9, 0),
            end: new Date(date.getFullYear(), date.getMonth(), date.getDate(), 10, 0),
            available: true
          },
          {
            start: new Date(date.getFullYear(), date.getMonth(), date.getDate(), 10, 0),
            end: new Date(date.getFullYear(), date.getMonth(), date.getDate(), 11, 0),
            available: true
          },
          {
            start: new Date(date.getFullYear(), date.getMonth(), date.getDate(), 14, 0),
            end: new Date(date.getFullYear(), date.getMonth(), date.getDate(), 15, 0),
            available: true
          }
        ]

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to check availability'
      } finally {
        this.loading = false
      }
    },

    setCurrentView(view: CalendarView) {
      this.currentView = view
    },

    setSelectedDate(date: Date) {
      this.selectedDate = date
    },

    setFilters(filters: ScheduleFilters) {
      this.filters = { ...filters }
    },

    setSelectedInterview(interview: InterviewSchedule | null) {
      this.selectedInterview = interview
    },

    getEndDate(): Date {
      const date = new Date(this.currentView.date)
      switch (this.currentView.type) {
        case 'day':
          return new Date(date.getTime() + 24 * 60 * 60 * 1000)
        case 'week':
          return new Date(date.getTime() + 7 * 24 * 60 * 60 * 1000)
        case 'month':
          return new Date(date.getFullYear(), date.getMonth() + 1, 0)
        default:
          return new Date(date.getTime() + 30 * 24 * 60 * 60 * 1000)
      }
    }
  }
})
