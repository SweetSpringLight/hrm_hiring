import { defineStore } from 'pinia'
import type { Candidate, FilterState, SortOption, PaginationState } from '../types'

// Constants for better maintainability
const DEFAULT_PAGE_SIZE = 20
const SEARCH_DEBOUNCE_MS = 300

export const useCandidateListStore = defineStore('candidateList', {
  state: () => ({
    candidates: [] as Candidate[],
    filteredCandidates: [] as Candidate[],
    selectedCandidates: [] as string[],
    filters: {
      status: [],
      position: [],
      department: [],
      source: [],
      skills: [],
      tags: []
    } as FilterState,
    sortBy: {
      field: 'appliedDate',
      order: 'desc' as const
    } as SortOption,
    searchQuery: '',
    pagination: {
      current: 1,
      pageSize: DEFAULT_PAGE_SIZE,
      total: 0
    } as PaginationState,
    loading: false,
    error: null as string | null,
    lastFetchTime: null as Date | null
  }),

  getters: {
    getCandidateById: (state) => (id: string) => {
      return state.candidates.find((candidate: Candidate) => candidate.id === id)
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

    getCandidatesByStatus: (state) => (status: string) => {
      return state.candidates.filter((candidate: Candidate) => candidate.applicationInfo.status === status)
    },

    // Optimized getters with memoization
    hasActiveFilters: (state) => {
      return Object.values(state.filters).some(value =>
        Array.isArray(value) ? value.length > 0 : value
      )
    },

    isDataStale: (state) => {
      if (!state.lastFetchTime) return true
      const now = new Date()
      const diff = now.getTime() - state.lastFetchTime.getTime()
      return diff > 5 * 60 * 1000 // 5 minutes
    }
  },

  actions: {
    transformMockDataToCandidate(item: any): Candidate {
      return {
        id: item.CandidateID?.toString() || Date.now().toString(),
        personalInfo: {
          fullName: item.CandidateName || '',
          email: item.Email || '',
          phone: item.Mobile || '',
          mobile: item.Mobile || '',
          avatar: item.Avatar || '',
          educationDegree: item.EducationDegreeName || '',
          educationPlace: item.EducationPlaceName || '',
          educationMajor: item.EducationMajorName || '',
          workPlaceRecent: item.WorkPlaceRecent || '',
          attractivePersonnel: item.AttractivePersonnel || ''
        },
        applicationInfo: {
          position: item.JobPositionName || item.RecruitmentName || '',
          department: item.OrganizationUnitName || '',
          appliedDate: item.ApplyDate ? new Date(item.ApplyDate) : new Date(),
          source: item.ChannelName || '',
          status: this.mapRecruitmentStatus(item.RecruitmentStatusReal),
          currentStage: item.RecruitmentRoundName || '',
          rating: item.Score || 0,
          recruitmentRound: item.RecruitmentRoundName || '',
          recruitmentCampaign: item.RecruitmentCampaignNames || '',
          jobTitle: item.RecruitmentName || '',
          jobPosting: item.RecruitmentCampaignNames || '',
          roundLabel: item.RecruitmentRoundName || ''
        },
        documents: {
          cv: `cv-${item.CandidateID}.pdf`
        },
        skills: [],
        experience: [],
        education: [],
        tags: [],
        notes: '',
        createdAt: item.ApplyDate ? new Date(item.ApplyDate) : new Date(),
        updatedAt: new Date()
      }
    },

    mapRecruitmentStatus(status: number): any {
      const statusMap: Record<number, string> = {
        1: 'applied',
        2: 'under_review',
        3: 'interviewed',
        4: 'hired',
        5: 'rejected'
      }
      return statusMap[status] || 'applied'
    },

    async fetchCandidates(forceRefresh = false) {
      // Skip fetch if data is fresh and not forcing refresh
      if (!forceRefresh && !this.isDataStale && this.candidates.length > 0) {
        return
      }

      this.loading = true
      this.error = null

      try {
        const mockData = await this.loadMockData()
        const mockCandidates: Candidate[] = mockData.map((item: any) =>
          this.transformMockDataToCandidate(item)
        )

        this.candidates = mockCandidates
        this.lastFetchTime = new Date()
        this.applyFilters()

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to fetch candidates'
        console.error('Error fetching candidates:', error)
      } finally {
        this.loading = false
      }
    },

    async loadMockData() {
      try {
        // Try using fetch API first
        const response = await fetch('/mock-interview.json')

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }

        const responseText = await response.text()
        const mockData = JSON.parse(responseText)

        if (!Array.isArray(mockData)) {
          throw new Error('Mock data is not in expected array format')
        }

        return mockData
      } catch (fetchError) {
        console.warn('Fetch failed, trying $fetch fallback:', fetchError)

        try {
          // Fallback to $fetch
          const mockData = await $fetch('/mock-interview.json')
          return Array.isArray(mockData) ? mockData : []
        } catch (fetchError2) {
          console.warn('$fetch failed, using hardcoded data:', fetchError2)
          // Fallback to hardcoded mock data
          return this.getHardcodedMockData()
        }
      }
    },

    getHardcodedMockData() {
      return [
        {
          CandidateID: 1,
          CandidateName: "Nguyễn Văn A",
          Mobile: "0123456789",
          Email: "nguyenvana@example.com",
          JobPositionName: "Frontend Developer",
          RecruitmentName: "Frontend Developer",
          ApplyDate: "2024-01-15",
          RecruitmentStatusReal: 1,
          Score: 4.5,
          ChannelName: "LinkedIn",
          RecruitmentRoundName: "Vòng 1",
          EducationDegreeName: "Cử nhân",
          EducationPlaceName: "Đại học Bách Khoa",
          EducationMajorName: "Công nghệ thông tin",
          WorkPlaceRecent: "Công ty ABC",
          AttractivePersonnel: "Có kinh nghiệm React"
        },
        {
          CandidateID: 2,
          CandidateName: "Trần Thị B",
          Mobile: "0987654321",
          Email: "tranthib@example.com",
          JobPositionName: "Backend Developer",
          RecruitmentName: "Backend Developer",
          ApplyDate: "2024-01-20",
          RecruitmentStatusReal: 2,
          Score: 4.0,
          ChannelName: "Website",
          RecruitmentRoundName: "Vòng 2",
          EducationDegreeName: "Thạc sĩ",
          EducationPlaceName: "Đại học Khoa học Tự nhiên",
          EducationMajorName: "Khoa học máy tính",
          WorkPlaceRecent: "Công ty XYZ",
          AttractivePersonnel: "Giỏi Node.js"
        }
      ]
    },

    async addCandidate(candidate: Omit<Candidate, 'id' | 'createdAt' | 'updatedAt'>) {
      this.loading = true
      this.error = null

      try {
        // TODO: Replace with actual API call
        // const response = await $fetch('/api/candidates', {
        //   method: 'POST',
        //   body: candidate
        // })

        const newCandidate: Candidate = {
          ...candidate,
          id: Date.now().toString(),
          createdAt: new Date(),
          updatedAt: new Date()
        }

        this.candidates.unshift(newCandidate)
        this.applyFilters()

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to add candidate'
      } finally {
        this.loading = false
      }
    },

    async updateCandidate(id: string, updates: Partial<Candidate>) {
      this.loading = true
      this.error = null

      try {
        // TODO: Replace with actual API call
        // const response = await $fetch(`/api/candidates/${id}`, {
        //   method: 'PUT',
        //   body: updates
        // })

        const index = this.candidates.findIndex((c: Candidate) => c.id === id)
        if (index !== -1) {
          this.candidates[index] = {
            ...this.candidates[index],
            ...updates,
            updatedAt: new Date()
          } as Candidate
          this.applyFilters()
        }

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to update candidate'
      } finally {
        this.loading = false
      }
    },

    async deleteCandidate(id: string) {
      this.loading = true
      this.error = null

      try {
        // TODO: Replace with actual API call
        // await $fetch(`/api/candidates/${id}`, {
        //   method: 'DELETE'
        // })

        this.candidates = this.candidates.filter((c: Candidate) => c.id !== id)
        this.selectedCandidates = this.selectedCandidates.filter((candidateId: string) => candidateId !== id)
        this.applyFilters()

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to delete candidate'
      } finally {
        this.loading = false
      }
    },

    async deleteCandidates(ids: string[]) {
      this.loading = true
      this.error = null

      try {
        // TODO: Replace with actual API call
        // await $fetch('/api/candidates/bulk-delete', {
        //   method: 'POST',
        //   body: { ids }
        // })

        this.candidates = this.candidates.filter((c: Candidate) => !ids.includes(c.id))
        this.selectedCandidates = []
        this.applyFilters()

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to delete candidates'
      } finally {
        this.loading = false
      }
    },

    setSearchQuery(query: string) {
      this.searchQuery = query
      this.pagination.current = 1 // Reset to first page when searching
      this.applyFilters()
    },

    setFilters(filters: FilterState) {
      this.filters = { ...filters }
      this.pagination.current = 1 // Reset to first page when filtering
      this.applyFilters()
    },

    setSortBy(sortBy: SortOption) {
      this.sortBy = sortBy
      this.applyFilters()
    },

    setPagination(pagination: Partial<PaginationState>) {
      this.pagination = { ...this.pagination, ...pagination }
    },

    // Optimized bulk operations
    bulkUpdateStatus(ids: string[], status: string) {
      ids.forEach(id => {
        const candidate = this.candidates.find((c: Candidate) => c.id === id)
        if (candidate) {
          candidate.applicationInfo.status = status as any
          candidate.updatedAt = new Date()
        }
      })
      this.applyFilters()
    },

    bulkUpdateTags(ids: string[], tags: string[]) {
      ids.forEach(id => {
        const candidate = this.candidates.find((c: Candidate) => c.id === id)
        if (candidate) {
          candidate.tags = [...new Set([...candidate.tags, ...tags])] // Remove duplicates
          candidate.updatedAt = new Date()
        }
      })
      this.applyFilters()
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

      // Apply search query with optimized filtering
      if (this.searchQuery.trim()) {
        const query = this.searchQuery.toLowerCase().trim()
        filtered = filtered.filter((candidate: Candidate) => {
          const fullName = candidate.personalInfo.fullName.toLowerCase()
          const email = candidate.personalInfo.email.toLowerCase()
          const phone = candidate.personalInfo.phone || ''
          const position = candidate.applicationInfo.position.toLowerCase()

          return fullName.includes(query) ||
                 email.includes(query) ||
                 phone.includes(query) ||
                 position.includes(query) ||
                 candidate.skills.some((skill: string) => skill.toLowerCase().includes(query))
        })
      }

      // Apply filters with optimized checks
      if (this.filters.status && this.filters.status.length > 0) {
        filtered = filtered.filter(candidate =>
          this.filters.status!.includes(candidate.applicationInfo.status)
        )
      }

      if (this.filters.position && this.filters.position.length > 0) {
        filtered = filtered.filter(candidate =>
          this.filters.position!.includes(candidate.applicationInfo.position)
        )
      }

      if (this.filters.department && this.filters.department.length > 0) {
        filtered = filtered.filter(candidate =>
          this.filters.department!.includes(candidate.applicationInfo.department)
        )
      }

      if (this.filters.source && this.filters.source.length > 0) {
        filtered = filtered.filter(candidate =>
          this.filters.source!.includes(candidate.applicationInfo.source)
        )
      }

      if (this.filters.skills && this.filters.skills.length > 0) {
        filtered = filtered.filter((candidate: Candidate) =>
          this.filters.skills!.some((skill: string) => candidate.skills.includes(skill))
        )
      }

      if (this.filters.tags && this.filters.tags.length > 0) {
        filtered = filtered.filter((candidate: Candidate) =>
          this.filters.tags!.some((tag: string) => candidate.tags.includes(tag))
        )
      }

      // Apply optimized sorting
      filtered.sort((a, b) => {
        const field = this.sortBy.field
        const order = this.sortBy.order

        let aValue: any
        let bValue: any

        switch (field) {
          case 'fullName':
            aValue = a.personalInfo.fullName
            bValue = b.personalInfo.fullName
            break
          case 'appliedDate':
            aValue = a.applicationInfo.appliedDate
            bValue = b.applicationInfo.appliedDate
            break
          case 'position':
            aValue = a.applicationInfo.position
            bValue = b.applicationInfo.position
            break
          case 'rating':
            aValue = a.applicationInfo.rating || 0
            bValue = b.applicationInfo.rating || 0
            break
          default:
            aValue = a.applicationInfo.appliedDate
            bValue = b.applicationInfo.appliedDate
        }

        if (aValue < bValue) return order === 'asc' ? -1 : 1
        if (aValue > bValue) return order === 'asc' ? 1 : -1
        return 0
      })

      this.filteredCandidates = filtered
      this.pagination.total = filtered.length

      // Reset pagination if current page is beyond total
      const maxPage = Math.ceil(filtered.length / this.pagination.pageSize)
      if (this.pagination.current > maxPage) {
        this.pagination.current = Math.max(1, maxPage)
      }
    },

    async exportCandidates(format: 'excel' | 'csv' = 'excel') {
      this.loading = true
      this.error = null

      try {
        // TODO: Replace with actual API call
        // const response = await $fetch('/api/candidates/export', {
        //   method: 'POST',
        //   body: {
        //     format,
        //     filters: this.filters,
        //     selectedIds: this.selectedCandidates
        //   }
        // })

        // Mock export - create downloadable file
        const dataToExport = this.selectedCandidates.length > 0
          ? this.filteredCandidates.filter((c: Candidate) => this.selectedCandidates.includes(c.id))
          : this.filteredCandidates

        this.downloadAsFile(dataToExport, format)

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to export candidates'
        console.error('Export error:', error)
      } finally {
        this.loading = false
      }
    },

    downloadAsFile(data: Candidate[], format: 'excel' | 'csv') {
      const headers = [
        'Họ và tên', 'Email', 'Số điện thoại', 'Vị trí', 'Trạng thái',
        'Ngày ứng tuyển', 'Nguồn', 'Đánh giá'
      ]

      const rows = data.map(candidate => [
        candidate.personalInfo.fullName,
        candidate.personalInfo.email,
        candidate.personalInfo.phone || candidate.personalInfo.mobile,
        candidate.applicationInfo.position,
        candidate.applicationInfo.status,
        candidate.applicationInfo.appliedDate.toLocaleDateString('vi-VN'),
        candidate.applicationInfo.source,
        candidate.applicationInfo.rating || 0
      ])

      if (format === 'csv') {
        const csvContent = [headers, ...rows]
          .map(row => row.map(field => `"${field}"`).join(','))
          .join('\n')

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
        const link = document.createElement('a')
        link.href = URL.createObjectURL(blob)
        link.download = `candidates_${new Date().toISOString().split('T')[0]}.csv`
        link.click()
      } else {
        // For Excel, we would need a library like xlsx
        console.log('Excel export would require xlsx library')
      }
    },

  }
})
