import { defineStore } from 'pinia'
import type { TalentPoolCandidate, Category, FilterState, PaginationState } from '~/types'

export const useTalentPoolStore = defineStore('talentPool', {
  state: () => ({
    candidates: [] as TalentPoolCandidate[],
    filteredCandidates: [] as TalentPoolCandidate[],
    categories: [] as Category[],
    filters: {
      potentialLevel: [],
      categories: [],
      skills: [],
      location: [],
      availability: []
    } as FilterState,
    searchQuery: '',
    selectedCandidates: [] as string[],
    loading: false,
    error: null as string | null,
    pagination: {
      current: 1,
      pageSize: 20,
      total: 0
    } as PaginationState,
    analytics: {
      totalCandidates: 0,
      highPotential: 0,
      mediumPotential: 0,
      lowPotential: 0,
      conversionRate: 0
    }
  }),

  getters: {
    getCandidateById: (state) => (id: string) => {
      return state.candidates.find(candidate => candidate.id === id)
    },

    getCandidatesByPotentialLevel: (state) => (level: string) => {
      return state.candidates.filter(candidate => candidate.potentialLevel.level === level)
    },

    getCandidatesByCategory: (state) => (categoryId: string) => {
      return state.candidates.filter(candidate =>
        candidate.categories.some(cat => cat.id === categoryId)
      )
    },

    getFilteredCandidatesCount: (state) => {
      return state.filteredCandidates.length
    },

    getSelectedCandidatesCount: (state) => {
      return state.selectedCandidates.length
    },

    isAllSelected: (state) => {
      return state.filteredCandidates.length > 0 &&
             state.selectedCandidates.length === state.filteredCandidates.length
    },

    getActiveCandidates: (state) => {
      return state.candidates.filter(candidate => candidate.status === 'active')
    },

    getPassiveCandidates: (state) => {
      return state.candidates.filter(candidate => candidate.status === 'passive')
    }
  },

  actions: {
    async fetchCandidates() {
      this.loading = true
      this.error = null

      try {
        // TODO: Replace with actual API call
        // const response = await $fetch('/api/talent-pool/candidates', {
        //   query: {
        //     page: this.pagination.current,
        //     limit: this.pagination.pageSize,
        //     search: this.searchQuery,
        //     filters: this.filters
        //   }
        // })

        // Mock data
        const mockCandidates: TalentPoolCandidate[] = [
          {
            id: '1',
            candidateId: '1',
            personalInfo: {
              fullName: 'Nguyễn Văn A',
              email: 'nguyenvana@email.com',
              phone: '0123456789',
              dateOfBirth: new Date('1990-01-01'),
              address: 'Hà Nội, Việt Nam'
            },
            skills: [
              { name: 'Vue.js', level: 5, category: 'Frontend', verified: true },
              { name: 'TypeScript', level: 4, category: 'Frontend', verified: true },
              { name: 'Node.js', level: 3, category: 'Backend', verified: false }
            ],
            experience: [],
            potentialLevel: {
              level: 'HIGH',
              score: 85,
              factors: [
                { factor: 'Technical Skills', score: 90, weight: 0.4, description: 'Strong technical background' },
                { factor: 'Experience', score: 80, weight: 0.3, description: 'Relevant work experience' },
                { factor: 'Communication', score: 85, weight: 0.3, description: 'Good communication skills' }
              ],
              lastAssessed: new Date('2024-01-15'),
              assessedBy: 'HR Manager'
            },
            categories: [
              { id: '1', name: 'Frontend Developer', type: 'position' as any, subcategories: [], weight: 1 },
              { id: '2', name: 'Vue.js', type: 'skill' as any, subcategories: [], weight: 1 }
            ],
            tags: ['Senior', 'Remote', 'Vue.js Expert'],
            status: 'active' as any,
            addedDate: new Date('2024-01-15'),
            lastInteraction: new Date('2024-01-20'),
            lastUpdated: new Date('2024-01-20'),
            interactions: [],
            notes: 'High potential candidate for senior frontend positions',
            availability: {
              status: 'immediate' as any,
              startDate: new Date('2024-02-01'),
              noticePeriod: 30,
              preferredStartDate: new Date('2024-02-15'),
              flexibility: 'Flexible with start date'
            },
            preferences: {
              preferredPositions: ['Senior Frontend Developer', 'Tech Lead'],
              preferredLocations: ['Hà Nội', 'Remote'],
              salaryExpectation: 25000000,
              workType: 'hybrid' as any,
              companySize: 'medium' as any
            },
            ratings: []
          }
        ]

        this.candidates = mockCandidates
        this.filteredCandidates = mockCandidates
        this.pagination.total = mockCandidates.length

        // Update analytics
        this.updateAnalytics()

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to fetch candidates'
      } finally {
        this.loading = false
      }
    },

    async fetchCategories() {
      try {
        // TODO: Replace with actual API call
        // const response = await $fetch('/api/talent-pool/categories')

        // Mock data
        this.categories = [
          { id: '1', name: 'Frontend Developer', type: 'position' as any, subcategories: ['React', 'Vue.js', 'Angular'], weight: 1 },
          { id: '2', name: 'Backend Developer', type: 'position' as any, subcategories: ['Node.js', 'Python', 'Java'], weight: 1 },
          { id: '3', name: 'Full Stack Developer', type: 'position' as any, subcategories: [], weight: 1 },
          { id: '4', name: 'Vue.js', type: 'skill' as any, subcategories: [], weight: 1 },
          { id: '5', name: 'TypeScript', type: 'skill' as any, subcategories: [], weight: 1 },
          { id: '6', name: 'Hà Nội', type: 'location' as any, subcategories: [], weight: 1 },
          { id: '7', name: 'TP.HCM', type: 'location' as any, subcategories: [], weight: 1 }
        ]

      } catch (error) {
        console.error('Failed to fetch categories:', error)
      }
    },

    async addToTalentPool(candidateId: string, potentialLevel: string, notes?: string) {
      this.loading = true
      this.error = null

      try {
        // TODO: Replace with actual API call
        // const response = await $fetch('/api/talent-pool/candidates', {
        //   method: 'POST',
        //   body: {
        //     candidateId,
        //     potentialLevel,
        //     notes
        //   }
        // })

        console.log('Adding candidate to talent pool:', candidateId, potentialLevel, notes)

        // Refresh the list
        await this.fetchCandidates()

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to add candidate to talent pool'
      } finally {
        this.loading = false
      }
    },

    async updatePotentialLevel(candidateId: string, level: string, score: number, factors: any[]) {
      this.loading = true
      this.error = null

      try {
        // TODO: Replace with actual API call
        // await $fetch(`/api/talent-pool/candidates/${candidateId}/potential-level`, {
        //   method: 'PUT',
        //   body: { level, score, factors }
        // })

        const candidate = this.candidates.find(c => c.id === candidateId)
        if (candidate) {
          candidate.potentialLevel = {
            level: level as any,
            score,
            factors,
            lastAssessed: new Date(),
            assessedBy: 'current-user'
          }
          candidate.lastUpdated = new Date()
        }

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to update potential level'
      } finally {
        this.loading = false
      }
    },

    async addInteraction(candidateId: string, interaction: any) {
      this.loading = true
      this.error = null

      try {
        // TODO: Replace with actual API call
        // await $fetch(`/api/talent-pool/candidates/${candidateId}/interactions`, {
        //   method: 'POST',
        //   body: interaction
        // })

        const candidate = this.candidates.find(c => c.id === candidateId)
        if (candidate) {
          candidate.interactions.push({
            ...interaction,
            id: Date.now().toString(),
            date: new Date(),
            createdBy: 'current-user'
          })
          candidate.lastInteraction = new Date()
          candidate.lastUpdated = new Date()
        }

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to add interaction'
      } finally {
        this.loading = false
      }
    },

    async removeFromTalentPool(candidateId: string) {
      this.loading = true
      this.error = null

      try {
        // TODO: Replace with actual API call
        // await $fetch(`/api/talent-pool/candidates/${candidateId}`, {
        //   method: 'DELETE'
        // })

        this.candidates = this.candidates.filter(c => c.id !== candidateId)
        this.selectedCandidates = this.selectedCandidates.filter(id => id !== candidateId)
        this.applyFilters()

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to remove candidate from talent pool'
      } finally {
        this.loading = false
      }
    },

    async exportCandidates(format: 'excel' | 'csv' = 'excel') {
      this.loading = true
      this.error = null

      try {
        // TODO: Replace with actual API call
        // const response = await $fetch('/api/talent-pool/export', {
        //   method: 'POST',
        //   body: {
        //     format,
        //     filters: this.filters,
        //     selectedIds: this.selectedCandidates
        //   }
        // })

        console.log('Exporting talent pool candidates:', {
          format,
          count: this.selectedCandidates.length || this.filteredCandidates.length
        })

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to export candidates'
      } finally {
        this.loading = false
      }
    },

    setSearchQuery(query: string) {
      this.searchQuery = query
      this.applyFilters()
    },

    setFilters(filters: FilterState) {
      this.filters = { ...filters }
      this.applyFilters()
    },

    setPagination(pagination: Partial<PaginationState>) {
      this.pagination = { ...this.pagination, ...pagination }
    },

    selectCandidate(id: string) {
      if (!this.selectedCandidates.includes(id)) {
        this.selectedCandidates.push(id)
      }
    },

    deselectCandidate(id: string) {
      this.selectedCandidates = this.selectedCandidates.filter(candidateId => candidateId !== id)
    },

    selectAllCandidates() {
      this.selectedCandidates = this.filteredCandidates.map(candidate => candidate.id)
    },

    deselectAllCandidates() {
      this.selectedCandidates = []
    },

    toggleCandidateSelection(id: string) {
      if (this.selectedCandidates.includes(id)) {
        this.deselectCandidate(id)
      } else {
        this.selectCandidate(id)
      }
    },

    applyFilters() {
      let filtered = [...this.candidates]

      // Apply search query
      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase()
        filtered = filtered.filter(candidate =>
          candidate.personalInfo.fullName.toLowerCase().includes(query) ||
          candidate.personalInfo.email.toLowerCase().includes(query) ||
          candidate.skills.some(skill => skill.name.toLowerCase().includes(query)) ||
          candidate.categories.some(cat => cat.name.toLowerCase().includes(query))
        )
      }

      // Apply potential level filter
      if (this.filters.potentialLevel && this.filters.potentialLevel.length > 0) {
        filtered = filtered.filter(candidate =>
          this.filters.potentialLevel!.includes(candidate.potentialLevel.level)
        )
      }

      // Apply category filter
      if (this.filters.categories && this.filters.categories.length > 0) {
        filtered = filtered.filter(candidate =>
          candidate.categories.some(cat => this.filters.categories!.includes(cat.id))
        )
      }

      // Apply skills filter
      if (this.filters.skills && this.filters.skills.length > 0) {
        filtered = filtered.filter(candidate =>
          this.filters.skills!.some(skill => candidate.skills.some(s => s.name === skill))
        )
      }

      this.filteredCandidates = filtered
      this.pagination.total = filtered.length
    },

    updateAnalytics() {
      this.analytics.totalCandidates = this.candidates.length
      this.analytics.highPotential = this.candidates.filter(c => c.potentialLevel.level === 'HIGH').length
      this.analytics.mediumPotential = this.candidates.filter(c => c.potentialLevel.level === 'MEDIUM').length
      this.analytics.lowPotential = this.candidates.filter(c => c.potentialLevel.level === 'LOW').length

      // Calculate conversion rate (mock data)
      this.analytics.conversionRate = 15.5
    }
  }
})
