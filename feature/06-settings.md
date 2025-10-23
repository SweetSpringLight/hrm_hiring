# Thiết lập (Settings)

## Tổng quan
Module thiết lập cung cấp các công cụ cấu hình và quản lý hệ thống, bao gồm quản lý danh mục, mẫu email và quy trình làm việc. Đây là trung tâm điều khiển để tùy chỉnh hệ thống theo nhu cầu của tổ chức.

## Cấu trúc chính

### 1. DANH MỤC (Categories)
**Mô tả**: Quản lý các danh mục và phân loại trong hệ thống

#### 1.1 Vị trí công việc (Job Position)
**Mô tả**: Quản lý danh sách các vị trí công việc trong tổ chức
**Chi tiết kỹ thuật**:
- CRUD operations cho job positions
- Hierarchical structure (Department > Team > Position)
- Position codes và descriptions
- Required skills và qualifications
- Salary ranges và benefits
- Active/Inactive status management

**UI Components**:
- JobPositionManager component
- PositionForm component
- PositionHierarchy component
- PositionSelector component

**API Endpoints**:
```
GET /api/settings/job-positions
POST /api/settings/job-positions
PUT /api/settings/job-positions/{id}
DELETE /api/settings/job-positions/{id}
```

#### 1.2 Ngành nghề (Industry/Profession)
**Mô tả**: Quản lý danh mục ngành nghề và lĩnh vực hoạt động
**Chi tiết kỹ thuật**:
- Industry classification system
- Sub-industry categories
- Industry-specific skills mapping
- Market trends và insights
- Competitor analysis
- Industry benchmarks

**UI Components**:
- IndustryManager component
- IndustryTree component
- IndustrySelector component
- IndustryInsights component

#### 1.3 Cấp bậc (Level/Rank)
**Mô tả**: Quản lý hệ thống cấp bậc và seniority levels
**Chi tiết kỹ thuật**:
- Level definitions (Junior, Mid, Senior, Lead, Manager, Director)
- Experience requirements cho từng level
- Skill expectations
- Career progression paths
- Compensation guidelines
- Performance criteria

**UI Components**:
- LevelManager component
- LevelProgression component
- LevelSelector component
- CareerPath component

#### 1.4 Trình độ đào tạo (Education Level)
**Mô tả**: Quản lý các mức độ học vấn và chứng chỉ
**Chi tiết kỹ thuật**:
- Education level hierarchy
- Degree types và specializations
- Certification programs
- Institution rankings
- Accreditation status
- Continuing education tracking

**UI Components**:
- EducationManager component
- EducationLevelSelector component
- CertificationTracker component
- InstitutionDatabase component

#### 1.5 Thẻ ứng viên (Candidate Tag)
**Mô tả**: Hệ thống tagging để phân loại và tìm kiếm ứng viên
**Chi tiết kỹ thuật**:
- Custom tag creation và management
- Tag categories và colors
- Tag usage analytics
- Bulk tag operations
- Tag permissions
- Tag suggestions

**UI Components**:
- TagManager component
- TagCloud component
- TagSelector component
- TagAnalytics component

#### 1.6 Loại tiềm năng (Potential Type)
**Mô tả**: Phân loại các loại tiềm năng của ứng viên
**Chi tiết kỹ thuật**:
- Potential type definitions
- Assessment criteria
- Scoring algorithms
- Growth indicators
- Development recommendations
- Success metrics

**UI Components**:
- PotentialTypeManager component
- PotentialAssessment component
- PotentialScoring component
- DevelopmentPlanner component

#### 1.7 Lý do loại (Reason for Rejection)
**Mô tả**: Quản lý danh sách lý do từ chối ứng viên
**Chi tiết kỹ thuật**:
- Standardized rejection reasons
- Custom reason creation
- Reason categories
- Feedback templates
- Analytics và reporting
- Improvement suggestions

**UI Components**:
- RejectionReasonManager component
- RejectionReasonSelector component
- FeedbackTemplate component
- RejectionAnalytics component

### 2. MẪU EMAIL (Email Templates)
**Mô tả**: Quản lý các mẫu email tự động cho các tình huống khác nhau

#### 2.1 Xác nhận ứng tuyển (Application Confirmation)
**Mô tả**: Email tự động xác nhận khi ứng viên nộp đơn
**Chi tiết kỹ thuật**:
- Template với placeholders
- Personalization options
- Multi-language support
- Brand customization
- A/B testing capabilities
- Delivery tracking

**Template Variables**:
- {{candidate_name}}
- {{position_title}}
- {{company_name}}
- {{application_date}}
- {{next_steps}}

**UI Components**:
- EmailTemplateEditor component
- TemplatePreview component
- VariableSelector component
- TemplateTester component

#### 2.2 Mời phỏng vấn (Interview Invitation)
**Mô tả**: Email mời phỏng vấn với thông tin chi tiết
**Chi tiết kỹ thuật**:
- Interview details integration
- Calendar invite attachment
- Interviewer information
- Location và directions
- Preparation guidelines
- Confirmation requirements

**UI Components**:
- InterviewInviteTemplate component
- CalendarIntegration component
- InterviewDetailsForm component

#### 2.3 Mời phỏng vấn lại (Re-interview Invitation)
**Mô tả**: Email cho các vòng phỏng vấn tiếp theo
**Chi tiết kỹ thuật**:
- Previous interview feedback
- Next round preparation
- Updated requirements
- Timeline information
- Contact information

#### 2.4 Loại ứng viên (Candidate Rejection)
**Mô tả**: Email thông báo từ chối ứng viên
**Chi tiết kỹ thuật**:
- Constructive feedback
- Future opportunities
- Company information
- Referral programs
- Feedback collection

#### 2.5 Mời ứng tuyển lại (Re-application Invitation)
**Mô tả**: Email mời ứng viên ứng tuyển cho vị trí mới
**Chi tiết kỹ thuật**:
- Personalized recommendations
- New position details
- Application process
- Timeline information
- Incentive programs

**API Endpoints**:
```
GET /api/settings/email-templates
POST /api/settings/email-templates
PUT /api/settings/email-templates/{id}
DELETE /api/settings/email-templates/{id}
POST /api/settings/email-templates/{id}/test
```

### 3. QUY TRÌNH (Process)
**Mô tả**: Quản lý và tùy chỉnh quy trình tuyển dụng

#### 3.1 Workflow Management
**Mô tả**: Thiết kế và quản lý quy trình tuyển dụng
**Chi tiết kỹ thuật**:
- Visual workflow builder
- Stage definitions
- Transition rules
- Approval processes
- Automation triggers
- SLA management

**UI Components**:
- WorkflowBuilder component
- StageManager component
- TransitionRules component
- AutomationTriggers component

#### 3.2 Approval Workflows
**Mô tả**: Quy trình phê duyệt cho các quyết định quan trọng
**Chi tiết kỹ thuật**:
- Multi-level approvals
- Role-based permissions
- Escalation rules
- Notification system
- Audit trail
- Override capabilities

**UI Components**:
- ApprovalWorkflow component
- ApprovalChain component
- EscalationRules component
- OverrideManager component

#### 3.3 Process Automation
**Mô tả**: Tự động hóa các bước trong quy trình
**Chi tiết kỹ thuật**:
- Rule-based automation
- Time-based triggers
- Event-driven actions
- Integration hooks
- Error handling
- Monitoring và logging

**UI Components**:
- AutomationManager component
- RuleBuilder component
- TriggerConfiguration component
- AutomationMonitor component

## Cấu trúc dữ liệu

### Settings Models
```typescript
interface JobPosition {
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

interface EmailTemplate {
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

interface WorkflowProcess {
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

interface WorkflowStage {
  id: string;
  name: string;
  type: StageType;
  order: number;
  requirements: StageRequirement[];
  assignees: string[];
  sla: number; // in hours
  isRequired: boolean;
}

interface WorkflowTransition {
  id: string;
  fromStage: string;
  toStage: string;
  conditions: TransitionCondition[];
  actions: TransitionAction[];
  isAutomatic: boolean;
}

enum EmailTemplateType {
  APPLICATION_CONFIRMATION = 'application_confirmation',
  INTERVIEW_INVITATION = 'interview_invitation',
  RE_INTERVIEW_INVITATION = 're_interview_invitation',
  CANDIDATE_REJECTION = 'candidate_rejection',
  RE_APPLICATION_INVITATION = 're_application_invitation'
}
```

## State Management

### Settings Store
```typescript
interface SettingsStore {
  categories: {
    jobPositions: JobPosition[];
    industries: Industry[];
    levels: Level[];
    educationLevels: EducationLevel[];
    candidateTags: CandidateTag[];
    potentialTypes: PotentialType[];
    rejectionReasons: RejectionReason[];
  };
  emailTemplates: EmailTemplate[];
  workflows: WorkflowProcess[];
  loading: boolean;
  error: string | null;
  activeTab: SettingsTab;
}
```

## User Interface

### 1. Settings Dashboard
**Mô tả**: Trang tổng quan các thiết lập hệ thống
**Features**:
- Quick access to all settings
- System status indicators
- Recent changes log
- Usage statistics
- Quick actions

**UI Components**:
- SettingsDashboard component
- SystemStatus component
- RecentChanges component
- QuickActions component

### 2. Category Management
**Mô tả**: Giao diện quản lý các danh mục
**Features**:
- Tree view cho hierarchical data
- Bulk operations
- Import/Export functionality
- Search và filtering
- Validation rules

**UI Components**:
- CategoryManager component
- CategoryTree component
- BulkOperations component
- ImportExport component

### 3. Template Editor
**Mô tả**: Rich text editor cho email templates
**Features**:
- WYSIWYG editor
- Variable insertion
- Preview functionality
- Version control
- A/B testing setup

**UI Components**:
- TemplateEditor component
- VariablePalette component
- TemplatePreview component
- VersionHistory component

### 4. Workflow Builder
**Mô tả**: Visual workflow designer
**Features**:
- Drag & drop interface
- Stage configuration
- Transition rules
- Automation setup
- Testing environment

**UI Components**:
- WorkflowCanvas component
- StageNode component
- TransitionLine component
- AutomationPanel component

## Security & Permissions

### 1. Access Control
- Role-based settings access
- Granular permissions
- Audit logging
- Change approval workflows
- Backup và restore

### 2. Data Validation
- Input validation
- Business rule enforcement
- Data integrity checks
- Error handling
- Rollback capabilities

## Integration & APIs

### 1. External Integrations
- HRIS synchronization
- Email service providers
- Calendar systems
- Document management
- Analytics platforms

### 2. API Management
- RESTful API design
- Rate limiting
- Authentication
- Documentation
- Versioning

**API Endpoints**:
```
GET /api/settings/categories/{type}
POST /api/settings/categories/{type}
PUT /api/settings/categories/{type}/{id}
DELETE /api/settings/categories/{type}/{id}

GET /api/settings/email-templates
POST /api/settings/email-templates
PUT /api/settings/email-templates/{id}
DELETE /api/settings/email-templates/{id}

GET /api/settings/workflows
POST /api/settings/workflows
PUT /api/settings/workflows/{id}
DELETE /api/settings/workflows/{id}
```

## Performance & Scalability

### 1. Data Management
- Caching strategies
- Database optimization
- Lazy loading
- Pagination
- Search optimization

### 2. User Experience
- Real-time updates
- Optimistic UI
- Progressive loading
- Offline support
- Mobile optimization

## Backup & Recovery

### 1. Data Backup
- Automated backups
- Incremental backups
- Cloud storage
- Retention policies
- Recovery testing

### 2. Disaster Recovery
- Business continuity planning
- Data replication
- Failover procedures
- Recovery time objectives
- Communication plans

## Monitoring & Analytics

### 1. System Monitoring
- Performance metrics
- Error tracking
- Usage analytics
- Health checks
- Alerting system

### 2. User Analytics
- Feature usage
- User behavior
- Performance impact
- Feedback collection
- Improvement insights

## Future Enhancements

### 1. AI-Powered Features
- Smart template suggestions
- Automated workflow optimization
- Predictive analytics
- Natural language processing
- Machine learning insights

### 2. Advanced Customization
- White-label options
- Custom branding
- Advanced integrations
- API marketplace
- Plugin system
