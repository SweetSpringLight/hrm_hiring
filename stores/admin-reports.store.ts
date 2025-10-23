import { defineStore } from 'pinia'
import type { ConversionAnalytics, SourceAnalytics, RecruitmentEffectiveness, DateRange } from '~/types'

export const useAdminReportsStore = defineStore('adminReports', {
  state: () => ({
    conversionAnalytics: null as ConversionAnalytics | null,
    sourceAnalytics: [] as SourceAnalytics[],
    recruitmentEffectiveness: null as RecruitmentEffectiveness | null,
    dateRange: {
      start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days ago
      end: new Date()
    } as DateRange,
    loading: false,
    error: null as string | null,
    selectedMetrics: [] as string[],
    reportType: 'overview' as string
  }),

  getters: {
    getConversionRateByStage: (state) => (stage: string) => {
      if (!state.conversionAnalytics) return 0
      const stageData = state.conversionAnalytics.funnel.find(s => s.stage === stage)
      return stageData?.conversionRate || 0
    },

    getTopPerformingSources: (state) => {
      return state.sourceAnalytics
        .sort((a, b) => b.conversionRate - a.conversionRate)
        .slice(0, 5)
    },

    getOverallConversionRate: (state) => {
      if (!state.conversionAnalytics) return 0
      const totalCandidates = state.conversionAnalytics.funnel[0]?.candidates || 0
      const hiredCandidates = state.conversionAnalytics.funnel[state.conversionAnalytics.funnel.length - 1]?.candidates || 0
      return totalCandidates > 0 ? (hiredCandidates / totalCandidates) * 100 : 0
    },

    getAverageTimeToHire: (state) => {
      return state.recruitmentEffectiveness?.timeToHire.average || 0
    },

    getAverageCostPerHire: (state) => {
      return state.recruitmentEffectiveness?.costPerHire.average || 0
    },

    getQualityOfHireScore: (state) => {
      return state.recruitmentEffectiveness?.qualityOfHire.performanceScore || 0
    }
  },

  actions: {
    async fetchConversionAnalytics() {
      this.loading = true
      this.error = null

      try {
        // TODO: Replace with actual API call
        // const response = await $fetch('/api/analytics/conversion-rates', {
        //   query: {
        //     startDate: this.dateRange.start.toISOString(),
        //     endDate: this.dateRange.end.toISOString()
        //   }
        // })

        // Mock data
        this.conversionAnalytics = {
          period: this.dateRange,
          funnel: [
            {
              stage: 'Application',
              candidates: 1000,
              conversionRate: 100,
              averageTime: 0,
              dropOffRate: 0
            },
            {
              stage: 'CV Review',
              candidates: 800,
              conversionRate: 80,
              averageTime: 2,
              dropOffRate: 20
            },
            {
              stage: 'Phone Interview',
              candidates: 400,
              conversionRate: 50,
              averageTime: 5,
              dropOffRate: 50
            },
            {
              stage: 'Technical Interview',
              candidates: 200,
              conversionRate: 50,
              averageTime: 7,
              dropOffRate: 50
            },
            {
              stage: 'Final Interview',
              candidates: 100,
              conversionRate: 50,
              averageTime: 10,
              dropOffRate: 50
            },
            {
              stage: 'Offer',
              candidates: 50,
              conversionRate: 50,
              averageTime: 12,
              dropOffRate: 50
            },
            {
              stage: 'Hired',
              candidates: 40,
              conversionRate: 80,
              averageTime: 15,
              dropOffRate: 20
            }
          ],
          conversionRates: [
            { stage: 'Application to CV Review', rate: 80, trend: 5, benchmark: 75 },
            { stage: 'CV Review to Phone', rate: 50, trend: -2, benchmark: 45 },
            { stage: 'Phone to Technical', rate: 50, trend: 3, benchmark: 40 },
            { stage: 'Technical to Final', rate: 50, trend: 0, benchmark: 50 },
            { stage: 'Final to Offer', rate: 50, trend: -5, benchmark: 60 },
            { stage: 'Offer to Hired', rate: 80, trend: 10, benchmark: 70 }
          ],
          trends: [
            { date: new Date('2024-01-01'), value: 75, category: 'Overall Conversion' },
            { date: new Date('2024-01-08'), value: 78, category: 'Overall Conversion' },
            { date: new Date('2024-01-15'), value: 80, category: 'Overall Conversion' },
            { date: new Date('2024-01-22'), value: 82, category: 'Overall Conversion' }
          ],
          benchmarks: [
            { metric: 'Overall Conversion Rate', value: 4, industryAverage: 3.5, percentile: 75 },
            { metric: 'Time to Hire', value: 15, industryAverage: 20, percentile: 80 },
            { metric: 'Cost per Hire', value: 5000, industryAverage: 6000, percentile: 70 }
          ]
        }

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to fetch conversion analytics'
      } finally {
        this.loading = false
      }
    },

    async fetchSourceAnalytics() {
      this.loading = true
      this.error = null

      try {
        // TODO: Replace with actual API call
        // const response = await $fetch('/api/analytics/source-performance', {
        //   query: {
        //     startDate: this.dateRange.start.toISOString(),
        //     endDate: this.dateRange.end.toISOString()
        //   }
        // })

        // Mock data
        this.sourceAnalytics = [
          {
            source: 'LinkedIn',
            totalCandidates: 400,
            hiredCandidates: 20,
            conversionRate: 5,
            costPerHire: 3000,
            qualityScore: 4.2,
            timeToHire: 12,
            roi: 150
          },
          {
            source: 'Company Website',
            totalCandidates: 300,
            hiredCandidates: 15,
            conversionRate: 5,
            costPerHire: 2000,
            qualityScore: 4.5,
            timeToHire: 10,
            roi: 200
          },
          {
            source: 'Employee Referral',
            totalCandidates: 150,
            hiredCandidates: 12,
            conversionRate: 8,
            costPerHire: 1000,
            qualityScore: 4.8,
            timeToHire: 8,
            roi: 300
          },
          {
            source: 'Job Boards',
            totalCandidates: 200,
            hiredCandidates: 8,
            conversionRate: 4,
            costPerHire: 4000,
            qualityScore: 3.8,
            timeToHire: 18,
            roi: 100
          },
          {
            source: 'Recruitment Agency',
            totalCandidates: 100,
            hiredCandidates: 6,
            conversionRate: 6,
            costPerHire: 8000,
            qualityScore: 4.0,
            timeToHire: 14,
            roi: 80
          }
        ]

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to fetch source analytics'
      } finally {
        this.loading = false
      }
    },

    async fetchRecruitmentEffectiveness() {
      this.loading = true
      this.error = null

      try {
        // TODO: Replace with actual API call
        // const response = await $fetch('/api/analytics/recruitment-effectiveness', {
        //   query: {
        //     startDate: this.dateRange.start.toISOString(),
        //     endDate: this.dateRange.end.toISOString()
        //   }
        // })

        // Mock data
        this.recruitmentEffectiveness = {
          timeToHire: {
            average: 15,
            median: 12,
            percentile95: 30,
            trend: 'down' as any,
            benchmark: 20
          },
          costPerHire: {
            average: 5000,
            breakdown: {
              advertising: 2000,
              recruiter: 1500,
              technology: 1000,
              other: 500
            },
            trend: 'stable' as any,
            benchmark: 6000
          },
          qualityOfHire: {
            retentionRate: 85,
            performanceScore: 4.2,
            managerSatisfaction: 4.5,
            timeToProductivity: 30
          },
          candidateExperience: {
            overallScore: 4.3,
            applicationProcess: 4.5,
            interviewExperience: 4.2,
            communication: 4.4,
            feedback: 4.0
          },
          recruiterPerformance: [
            {
              recruiterId: '1',
              name: 'HR Manager A',
              candidatesHired: 15,
              averageTimeToHire: 12,
              candidateSatisfaction: 4.5,
              qualityScore: 4.3
            },
            {
              recruiterId: '2',
              name: 'HR Manager B',
              candidatesHired: 12,
              averageTimeToHire: 18,
              candidateSatisfaction: 4.2,
              qualityScore: 4.1
            }
          ],
          processEfficiency: {
            averageStageTime: 2.5,
            bottlenecks: ['Technical Interview', 'Reference Check'],
            efficiency: 75,
            automation: 60
          }
        }

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to fetch recruitment effectiveness'
      } finally {
        this.loading = false
      }
    },

    async generateCustomReport(reportConfig: any) {
      this.loading = true
      this.error = null

      try {
        // TODO: Replace with actual API call
        // const response = await $fetch('/api/reports/generate', {
        //   method: 'POST',
        //   body: {
        //     ...reportConfig,
        //     dateRange: this.dateRange
        //   }
        // })

        console.log('Generating custom report:', reportConfig)

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to generate custom report'
      } finally {
        this.loading = false
      }
    },

    async exportReport(reportId: string, format: 'pdf' | 'excel' | 'csv' = 'pdf') {
      this.loading = true
      this.error = null

      try {
        // TODO: Replace with actual API call
        // const response = await $fetch(`/api/reports/${reportId}/export`, {
        //   method: 'POST',
        //   body: { format }
        // })

        console.log('Exporting report:', reportId, 'format:', format)

      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Failed to export report'
      } finally {
        this.loading = false
      }
    },

    setDateRange(dateRange: DateRange) {
      this.dateRange = dateRange
    },

    setSelectedMetrics(metrics: string[]) {
      this.selectedMetrics = metrics
    },

    setReportType(type: string) {
      this.reportType = type
    },

    async refreshAllData() {
      await Promise.all([
        this.fetchConversionAnalytics(),
        this.fetchSourceAnalytics(),
        this.fetchRecruitmentEffectiveness()
      ])
    },

    async fetchAnalytics() {
      return this.refreshAllData()
    }
  }
})
