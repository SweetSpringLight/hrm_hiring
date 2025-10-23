// Core Types for Candidate Management System

export interface Candidate {
  id: string;
  personalInfo: PersonalInfo;
  applicationInfo: ApplicationInfo;
  documents: Documents;
  skills: string[];
  experience: WorkExperience[];
  education: Education[];
  tags: string[];
  notes: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth?: Date;
  address?: string;
  avatar?: string;
  gender?: string;
  socialMedia?: SocialMedia;
  emergencyContact?: Contact;
  // New fields from mock data
  mobile?: string;
  educationDegree?: string;
  educationPlace?: string;
  educationMajor?: string;
  workPlaceRecent?: string;
  attractivePersonnel?: string;
}

export interface ApplicationInfo {
  position: string;
  department: string;
  appliedDate: Date;
  source: string;
  status: CandidateStatus;
  currentStage: string;
  rating?: number;
  expectedSalary?: number;
  availability?: Date;
  noticePeriod?: number;
  // New fields from mock data
  recruitmentRound?: string;
  recruitmentCampaign?: string;
  jobTitle?: string;
  jobPosting?: string;
  roundLabel?: string;
}

export interface Documents {
  cv: string;
  coverLetter?: string;
  certificates?: string[];
}

export interface WorkExperience {
  id: string;
  company: string;
  position: string;
  startDate: Date;
  endDate?: Date;
  description: string;
  achievements: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: Date;
  endDate?: Date;
  gpa?: number;
}

export interface SocialMedia {
  linkedin?: string;
  github?: string;
  twitter?: string;
  portfolio?: string;
}

export interface Contact {
  name: string;
  relationship: string;
  phone: string;
  email?: string;
}

export enum CandidateStatus {
  APPLIED = 'applied',
  UNDER_REVIEW = 'under_review',
  INTERVIEWED = 'interviewed',
  HIRED = 'hired',
  REJECTED = 'rejected',
  WITHDRAWN = 'withdrawn'
}

// Interview Schedule Types
export interface InterviewSchedule {
  id: string;
  candidateId: string;
  candidate: Candidate;
  position: string;
  stage: InterviewStage;
  interviewers: Interviewer[];
  scheduledDate: Date;
  duration: number;
  location: InterviewLocation;
  status: InterviewStatus;
  meetingLink?: string;
  roomId?: string;
  notes?: string;
  reminders: Reminder[];
  feedback?: InterviewFeedback;
  createdAt: Date;
  updatedAt: Date;
}

export interface Interviewer {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  availability: TimeSlot[];
  timezone: string;
}

export interface InterviewLocation {
  type: 'physical' | 'virtual' | 'hybrid';
  address?: string;
  room?: string;
  meetingLink?: string;
  instructions?: string;
}

export interface Reminder {
  id: string;
  type: 'email' | 'sms' | 'push';
  sendAt: Date;
  sent: boolean;
  template: string;
}

export interface InterviewFeedback {
  id: string;
  interviewerId: string;
  rating: number;
  comments: string;
  strengths: string[];
  weaknesses: string[];
  recommendation: 'hire' | 'no_hire' | 'maybe';
  createdAt: Date;
}

export enum InterviewStatus {
  SCHEDULED = 'scheduled',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
  RESCHEDULED = 'rescheduled',
  NO_SHOW = 'no_show'
}

export enum InterviewStage {
  SCREENING = 'screening',
  TECHNICAL = 'technical',
  BEHAVIORAL = 'behavioral',
  FINAL = 'final',
  HR = 'hr'
}

// Talent Pool Types
export interface TalentPoolCandidate {
  id: string;
  candidateId: string;
  personalInfo: PersonalInfo;
  skills: Skill[];
  experience: WorkExperience[];
  potentialLevel: PotentialLevel;
  categories: Category[];
  tags: string[];
  status: TalentPoolStatus;
  addedDate: Date;
  lastInteraction: Date;
  lastUpdated: Date;
  interactions: Interaction[];
  notes: string;
  availability: Availability;
  preferences: CandidatePreferences;
  ratings: Rating[];
}

export interface Skill {
  name: string;
  level: number;
  category: string;
  verified: boolean;
}

export interface PotentialLevel {
  level: 'HIGH' | 'MEDIUM' | 'LOW';
  score: number;
  factors: PotentialFactor[];
  lastAssessed: Date;
  assessedBy: string;
}

export interface PotentialFactor {
  factor: string;
  score: number;
  weight: number;
  description: string;
}

export interface Category {
  id: string;
  name: string;
  type: CategoryType;
  subcategories: string[];
  weight: number;
}

export enum CategoryType {
  SKILL = 'skill',
  POSITION = 'position',
  INDUSTRY = 'industry',
  LOCATION = 'location',
  EXPERIENCE = 'experience'
}

export interface Interaction {
  id: string;
  type: InteractionType;
  date: Date;
  description: string;
  outcome: string;
  nextAction?: string;
  createdBy: string;
}

export enum InteractionType {
  EMAIL = 'email',
  PHONE = 'phone',
  MEETING = 'meeting',
  INTERVIEW = 'interview',
  REFERENCE = 'reference',
  SOCIAL = 'social'
}

export interface Availability {
  status: AvailabilityStatus;
  startDate?: Date;
  noticePeriod?: number;
  preferredStartDate?: Date;
  flexibility: string;
}

export enum AvailabilityStatus {
  IMMEDIATE = 'immediate',
  ONE_MONTH = 'one_month',
  THREE_MONTHS = 'three_months',
  SIX_MONTHS = 'six_months',
  PASSIVE = 'passive',
  NOT_AVAILABLE = 'not_available'
}

export interface CandidatePreferences {
  preferredPositions: string[];
  preferredLocations: string[];
  salaryExpectation?: number;
  workType: 'remote' | 'onsite' | 'hybrid';
  companySize: 'startup' | 'medium' | 'large' | 'enterprise';
}

export interface Rating {
  id: string;
  ratedBy: string;
  category: string;
  score: number;
  comments: string;
  date: Date;
}

export enum TalentPoolStatus {
  ACTIVE = 'active',
  PASSIVE = 'passive',
  NOT_INTERESTED = 'not_interested'
}

// Settings Types
export interface JobPosition {
  id: string;
  title: string;
  code: string;
  department: string;
  team?: string;
  level: string;
  description: string;
  requiredSkills: string[];
  qualifications: string[];
  salaryRange: SalaryRange;
  benefits: string[];
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

export interface SalaryRange {
  min: number;
  max: number;
  currency: string;
}

export interface EmailTemplate {
  id: string;
  name: string;
  type: EmailTemplateType;
  subject: string;
  body: string;
  variables: TemplateVariable[];
  language: string;
  isActive: boolean;
  version: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface TemplateVariable {
  name: string;
  description: string;
  example: string;
}

export enum EmailTemplateType {
  APPLICATION_CONFIRMATION = 'application_confirmation',
  INTERVIEW_INVITATION = 'interview_invitation',
  RE_INTERVIEW_INVITATION = 're_interview_invitation',
  CANDIDATE_REJECTION = 'candidate_rejection',
  RE_APPLICATION_INVITATION = 're_application_invitation'
}

export interface WorkflowProcess {
  id: string;
  name: string;
  description: string;
  stages: WorkflowStage[];
  transitions: WorkflowTransition[];
  automations: WorkflowAutomation[];
  isActive: boolean;
  version: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface WorkflowStage {
  id: string;
  name: string;
  type: StageType;
  order: number;
  requirements: StageRequirement[];
  assignees: string[];
  sla: number;
  isRequired: boolean;
}

export interface WorkflowTransition {
  id: string;
  fromStage: string;
  toStage: string;
  conditions: TransitionCondition[];
  actions: TransitionAction[];
  isAutomatic: boolean;
}

export interface WorkflowAutomation {
  id: string;
  trigger: AutomationTrigger;
  action: AutomationAction;
  conditions: AutomationCondition[];
}

export enum StageType {
  APPLICATION = 'application',
  SCREENING = 'screening',
  INTERVIEW = 'interview',
  ASSESSMENT = 'assessment',
  REFERENCE_CHECK = 'reference_check',
  OFFER = 'offer',
  ONBOARDING = 'onboarding'
}

export interface StageRequirement {
  type: string;
  description: string;
  isRequired: boolean;
}

export interface TransitionCondition {
  field: string;
  operator: string;
  value: any;
}

export interface TransitionAction {
  type: string;
  parameters: Record<string, any>;
}

export interface AutomationTrigger {
  type: string;
  conditions: Record<string, any>;
}

export interface AutomationAction {
  type: string;
  parameters: Record<string, any>;
}

export interface AutomationCondition {
  field: string;
  operator: string;
  value: any;
}

// Analytics Types
export interface ConversionAnalytics {
  period: DateRange;
  funnel: FunnelStage[];
  conversionRates: ConversionRate[];
  trends: TrendData[];
  benchmarks: BenchmarkData[];
}

export interface FunnelStage {
  stage: string;
  candidates: number;
  conversionRate: number;
  averageTime: number;
  dropOffRate: number;
}

export interface ConversionRate {
  stage: string;
  rate: number;
  trend: number;
  benchmark: number;
}

export interface TrendData {
  date: Date;
  value: number;
  category: string;
}

export interface BenchmarkData {
  metric: string;
  value: number;
  industryAverage: number;
  percentile: number;
}

export interface DateRange {
  start: Date;
  end: Date;
}

export interface SourceAnalytics {
  source: string;
  totalCandidates: number;
  hiredCandidates: number;
  conversionRate: number;
  costPerHire: number;
  qualityScore: number;
  timeToHire: number;
  roi: number;
}

export interface RecruitmentEffectiveness {
  timeToHire: TimeMetric;
  costPerHire: CostMetric;
  qualityOfHire: QualityMetric;
  candidateExperience: ExperienceMetric;
  recruiterPerformance: RecruiterMetric[];
  processEfficiency: ProcessMetric;
}

export interface TimeMetric {
  average: number;
  median: number;
  percentile95: number;
  trend: TrendDirection;
  benchmark: number;
}

export interface CostMetric {
  average: number;
  breakdown: CostBreakdown;
  trend: TrendDirection;
  benchmark: number;
}

export interface CostBreakdown {
  advertising: number;
  recruiter: number;
  technology: number;
  other: number;
}

export interface QualityMetric {
  retentionRate: number;
  performanceScore: number;
  managerSatisfaction: number;
  timeToProductivity: number;
}

export interface ExperienceMetric {
  overallScore: number;
  applicationProcess: number;
  interviewExperience: number;
  communication: number;
  feedback: number;
}

export interface RecruiterMetric {
  recruiterId: string;
  name: string;
  candidatesHired: number;
  averageTimeToHire: number;
  candidateSatisfaction: number;
  qualityScore: number;
}

export interface ProcessMetric {
  averageStageTime: number;
  bottlenecks: string[];
  efficiency: number;
  automation: number;
}

export enum TrendDirection {
  UP = 'up',
  DOWN = 'down',
  STABLE = 'stable'
}

// Common Types
export interface PaginationState {
  current: number;
  pageSize: number;
  total: number;
}

export interface FilterState {
  status?: string[];
  position?: string[];
  department?: string[];
  source?: string[];
  dateRange?: DateRange;
  skills?: string[];
  tags?: string[];
}

export interface SortOption {
  field: string;
  order: 'asc' | 'desc';
}

export interface TimeSlot {
  start: Date;
  end: Date;
  available: boolean;
}

export interface CalendarView {
  type: 'month' | 'week' | 'day';
  date: Date;
}

export interface ScheduleFilters {
  interviewers?: string[];
  stages?: InterviewStage[];
  status?: InterviewStatus[];
  dateRange?: DateRange;
}

// UI State Types
export interface UIState {
  loading: boolean;
  error: string | null;
  selectedItems: string[];
  activeTab: string;
  sidebarCollapsed: boolean;
  theme: 'light' | 'dark';
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
  pagination?: PaginationState;
}

export interface ApiError {
  message: string;
  code: string;
  details?: Record<string, any>;
}
