# Lịch phỏng vấn (Interview Schedule)

## Tổng quan
Module lịch phỏng vấn cung cấp hệ thống quản lý lịch trình phỏng vấn toàn diện, bao gồm lập lịch, quản lý thời gian, gửi thông báo và theo dõi tiến độ phỏng vấn.

## Chức năng chính

### 1. Lập lịch phỏng vấn (Schedule Interview)
**Mô tả**: Tạo và quản lý lịch phỏng vấn cho ứng viên
**Chi tiết kỹ thuật**:
- Calendar picker với time slots
- Multi-interviewer scheduling
- Meeting room booking integration
- Duration management (30min, 1h, 1.5h, 2h)
- Recurring interview series
- Time zone handling
- Conflict detection và resolution

**UI Components**:
- ScheduleInterviewModal component
- CalendarPicker component
- TimeSlotSelector component
- InterviewerSelector component
- MeetingRoomSelector component

**API Endpoints**:
```
POST /api/interviews/schedule
GET /api/interviews/available-slots
GET /api/interviewers/availability
```

### 2. Quản lý lịch trình (Schedule Management)
**Mô tả**: Dashboard quản lý tất cả lịch phỏng vấn
**Chi tiết kỹ thuật**:
- Calendar view (month, week, day)
- List view với filters
- Drag & drop rescheduling
- Bulk operations (reschedule, cancel)
- Status tracking (scheduled, completed, cancelled)
- Reminder management

**UI Components**:
- ScheduleCalendar component
- ScheduleListView component
- ScheduleFilters component
- BulkActionBar component

### 3. Thông báo tự động (Automated Notifications)
**Mô tả**: Hệ thống gửi thông báo tự động cho tất cả bên liên quan
**Chi tiết kỹ thuật**:
- Email notifications (24h, 2h, 30min trước)
- SMS notifications (optional)
- Calendar invites (Google, Outlook)
- Push notifications
- Customizable notification templates
- Notification preferences per user

**UI Components**:
- NotificationSettings component
- NotificationTemplateEditor component
- NotificationHistory component

**API Endpoints**:
```
POST /api/interviews/{id}/send-invite
POST /api/interviews/{id}/send-reminder
GET /api/notification-templates
```

### 4. Quản lý phòng họp (Meeting Room Management)
**Mô tả**: Tích hợp quản lý phòng họp và tài nguyên
**Chi tiết kỹ thuật**:
- Room availability checking
- Equipment booking (projector, whiteboard)
- Room capacity management
- Virtual meeting links (Zoom, Teams)
- Room conflict resolution

**UI Components**:
- RoomBooking component
- EquipmentSelector component
- VirtualMeetingSetup component

### 5. Theo dõi tiến độ (Progress Tracking)
**Mô tả**: Monitor và track tiến độ phỏng vấn
**Chi tiết kỹ thuật**:
- Real-time status updates
- Interview completion tracking
- Feedback collection
- Next steps automation
- Performance metrics

**UI Components**:
- ProgressTracker component
- InterviewStatus component
- FeedbackCollector component

## Cấu trúc dữ liệu

### Interview Schedule Model
```typescript
interface InterviewSchedule {
  id: string;
  candidateId: string;
  candidate: Candidate;
  position: string;
  stage: InterviewStage;
  interviewers: Interviewer[];
  scheduledDate: Date;
  duration: number; // in minutes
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

interface Interviewer {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  availability: TimeSlot[];
  timezone: string;
}

interface InterviewLocation {
  type: 'physical' | 'virtual' | 'hybrid';
  address?: string;
  room?: string;
  meetingLink?: string;
  instructions?: string;
}

interface Reminder {
  id: string;
  type: 'email' | 'sms' | 'push';
  sendAt: Date;
  sent: boolean;
  template: string;
}

enum InterviewStatus {
  SCHEDULED = 'scheduled',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
  RESCHEDULED = 'rescheduled',
  NO_SHOW = 'no_show'
}

enum InterviewStage {
  SCREENING = 'screening',
  TECHNICAL = 'technical',
  BEHAVIORAL = 'behavioral',
  FINAL = 'final',
  HR = 'hr'
}
```

## Giao diện người dùng

### 1. Calendar View
**Mô tả**: Giao diện lịch để xem và quản lý lịch phỏng vấn
**Features**:
- Monthly, weekly, daily views
- Color-coded by interview stage
- Click to view details
- Drag & drop rescheduling
- Quick add interview
- Filter by interviewer, stage, status

**UI Components**:
- CalendarView component
- CalendarHeader component
- CalendarEvent component
- CalendarFilters component

### 2. List View
**Mô tả**: Danh sách chi tiết các cuộc phỏng vấn
**Features**:
- Sortable columns
- Advanced filtering
- Bulk actions
- Quick status updates
- Search functionality
- Export to Excel

**UI Components**:
- InterviewListView component
- InterviewTable component
- InterviewFilters component
- InterviewActions component

### 3. Interview Details Modal
**Mô tả**: Modal hiển thị chi tiết cuộc phỏng vấn
**Features**:
- Complete interview information
- Candidate profile preview
- Interviewer details
- Meeting link access
- Quick actions (reschedule, cancel, complete)
- Notes and feedback

**UI Components**:
- InterviewDetailsModal component
- CandidatePreview component
- InterviewerInfo component
- QuickActions component

## Workflow Management

### 1. Interview Workflow
```typescript
interface InterviewWorkflow {
  stages: InterviewStage[];
  transitions: WorkflowTransition[];
  automations: WorkflowAutomation[];
  notifications: WorkflowNotification[];
}

interface WorkflowTransition {
  from: InterviewStage;
  to: InterviewStage;
  conditions: TransitionCondition[];
  actions: TransitionAction[];
}

interface WorkflowAutomation {
  trigger: AutomationTrigger;
  action: AutomationAction;
  conditions: AutomationCondition[];
}
```

### 2. Automated Actions
- Auto-schedule next round based on feedback
- Auto-send rejection emails
- Auto-move to talent pool
- Auto-generate interview reports
- Auto-update candidate status

## Integration & APIs

### External Calendar Integration
```typescript
interface CalendarIntegration {
  provider: 'google' | 'outlook' | 'calendly';
  credentials: CalendarCredentials;
  syncSettings: SyncSettings;
  webhooks: WebhookConfig[];
}

// API Endpoints
GET /api/calendar/sync
POST /api/calendar/webhook
GET /api/calendar/availability
```

### Video Conferencing Integration
```typescript
interface VideoConferenceIntegration {
  provider: 'zoom' | 'teams' | 'meet';
  meetingSettings: MeetingSettings;
  recordingSettings: RecordingSettings;
  breakoutRooms: BreakoutRoomConfig;
}
```

## State Management

### Schedule Store
```typescript
interface InterviewScheduleStore {
  interviews: InterviewSchedule[];
  currentView: CalendarView;
  selectedDate: Date;
  filters: ScheduleFilters;
  loading: boolean;
  error: string | null;
  selectedInterview: InterviewSchedule | null;
  availability: TimeSlot[];
}
```

## Performance Optimization

### 1. Data Loading
- Lazy loading cho calendar events
- Pagination cho interview list
- Caching cho availability data
- Optimistic updates cho UI

### 2. Real-time Updates
- WebSocket cho real-time status updates
- Push notifications cho mobile
- Auto-refresh cho calendar view

## Security & Permissions

### 1. Access Control
- Role-based interview scheduling
- Interviewer-specific permissions
- Candidate data privacy
- Meeting room access control

### 2. Data Security
- Encrypted meeting links
- Secure file sharing
- Audit trail cho tất cả actions
- GDPR compliance

## Mobile Support

### 1. Mobile App Features
- Native calendar integration
- Push notifications
- Offline viewing
- Quick actions

### 2. Responsive Design
- Touch-friendly calendar
- Mobile-optimized forms
- Swipe gestures
- Progressive Web App

## Analytics & Reporting

### 1. Interview Metrics
- Interview completion rates
- Average interview duration
- Interviewer utilization
- Candidate no-show rates
- Time-to-hire metrics

### 2. Reports
- Interview schedule reports
- Interviewer performance reports
- Candidate pipeline reports
- Resource utilization reports

**UI Components**:
- InterviewAnalytics component
- ScheduleReports component
- MetricsDashboard component

## Testing Strategy

### 1. Unit Tests
- Schedule logic testing
- Date/time calculations
- Validation functions
- State management

### 2. Integration Tests
- Calendar API integration
- Email notification testing
- Video conference integration
- Database operations

### 3. E2E Tests
- Complete interview scheduling workflow
- Rescheduling scenarios
- Notification delivery
- Mobile app testing

## Accessibility

### 1. WCAG Compliance
- Keyboard navigation
- Screen reader support
- Color contrast compliance
- Focus management

### 2. Internationalization
- Multi-timezone support
- Localized date formats
- Multi-language interface
- Cultural considerations

## Future Enhancements

### 1. AI-Powered Features
- Smart scheduling suggestions
- Interviewer matching
- Optimal time slot recommendations
- Automated follow-ups

### 2. Advanced Analytics
- Predictive analytics
- Interview success prediction
- Resource optimization
- Performance insights
