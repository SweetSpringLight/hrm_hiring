# Hồ sơ ứng viên chi tiết (Detailed Candidate Profile)

## Tổng quan
Module hồ sơ ứng viên chi tiết cung cấp giao diện toàn diện để xem, quản lý và tương tác với thông tin chi tiết của từng ứng viên. Đây là trung tâm điều khiển cho tất cả các hoạt động liên quan đến một ứng viên cụ thể.

## Cấu trúc giao diện

### Layout tổng thể
- **Phần trái (Left Panel)**: Thông tin tóm tắt và điều khiển
- **Phần phải (Right Panel)**: Danh sách các chức năng chi tiết

## Phần trái: Thông tin tóm tắt & điều khiển

### 1. Thông tin ứng tuyển (Application Information)

#### Chuyển trạng thái (Change Status)
**Mô tả**: Quản lý trạng thái ứng tuyển của ứng viên
**Chi tiết kỹ thuật**:
- Dropdown với các trạng thái: Đã nộp, Đang xem xét, Đã phỏng vấn, Đã tuyển, Từ chối
- Workflow validation (chỉ cho phép chuyển trạng thái hợp lệ)
- Lịch sử thay đổi trạng thái
- Thông báo tự động khi thay đổi trạng thái

**UI Components**:
- StatusDropdown component
- StatusHistory component
- StatusChangeModal component

#### Chuyển vòng (Move to Next Round)
**Mô tả**: Quản lý quy trình phỏng vấn và chuyển vòng
**Chi tiết kỹ thuật**:
- Danh sách các vòng phỏng vấn: CV Review, Phone Interview, Technical Test, Final Interview
- Progress indicator hiển thị vòng hiện tại
- Chuyển vòng với ghi chú và đánh giá
- Tự động gửi email thông báo

**UI Components**:
- RoundProgress component
- RoundTransitionModal component
- InterviewRoundCard component

#### Chuyển vào kho tiềm năng (Move to Talent Pool)
**Mô tả**: Chuyển ứng viên vào kho tiềm năng để theo dõi lâu dài
**Chi tiết kỹ thuật**:
- Modal xác nhận với lý do chuyển
- Phân loại theo loại tiềm năng
- Gắn tag và ghi chú
- Tự động cập nhật trạng thái

**UI Components**:
- TalentPoolModal component
- PotentialTypeSelector component

#### Gắn nhãn (Tagging)
**Mô tả**: Hệ thống gắn nhãn để phân loại và tìm kiếm ứng viên
**Chi tiết kỹ thuật**:
- Tag cloud hiển thị các tag hiện tại
- Autocomplete khi thêm tag mới
- Color-coded tags
- Bulk tag operations

**UI Components**:
- TagCloud component
- TagInput component
- TagSelector component

### 2. Thông tin cá nhân (Personal Information)
**Mô tả**: Hiển thị thông tin cá nhân cơ bản của ứng viên
**Chi tiết kỹ thuật**:
- Avatar với upload functionality
- Thông tin liên hệ (email, phone, address)
- Thông tin cá nhân (ngày sinh, giới tính)
- Social media links
- Emergency contact

**UI Components**:
- PersonalInfoCard component
- AvatarUpload component
- ContactInfo component

### 3. Theo dõi ứng viên (Candidate Tracking)
**Mô tả**: Dashboard theo dõi hoạt động và tiến độ của ứng viên
**Chi tiết kỹ thuật**:
- Timeline hiển thị các hoạt động gần đây
- Metrics: thời gian trong hệ thống, số lần tương tác
- Activity feed với filter theo loại hoạt động
- Quick actions cho các tác vụ thường dùng

**UI Components**:
- TrackingDashboard component
- ActivityTimeline component
- QuickActions component

## Phần phải: Danh sách các chức năng

### 1. Hồ sơ ứng viên (Candidate Profile)
**Mô tả**: Tab hiển thị thông tin chi tiết và đầy đủ về ứng viên
**Chi tiết kỹ thuật**:
- Thông tin cá nhân đầy đủ
- Kinh nghiệm làm việc với timeline
- Học vấn và chứng chỉ
- Kỹ năng với level rating
- Sở thích và mục tiêu nghề nghiệp
- Thông tin tham khảo

**UI Components**:
- ProfileOverview component
- WorkExperienceTimeline component
- EducationSection component
- SkillsMatrix component
- ReferencesSection component

### 2. Email
**Mô tả**: Quản lý tất cả email liên quan đến ứng viên
**Chi tiết kỹ thuật**:
- Danh sách email đã gửi/nhận
- Email templates cho các tình huống khác nhau
- Compose email với rich text editor
- Email tracking (đã đọc, đã click)
- Scheduled emails
- Email history và thread

**API Endpoints**:
```
GET /api/candidates/{id}/emails
POST /api/candidates/{id}/emails
GET /api/email-templates
```

**UI Components**:
- EmailList component
- EmailComposer component
- EmailTemplateSelector component
- EmailThread component

### 3. Đánh giá (Evaluation)
**Mô tả**: Hệ thống đánh giá ứng viên theo nhiều tiêu chí
**Chi tiết kỹ thuật**:
- Rating system (1-5 stars) cho các kỹ năng
- Đánh giá của nhiều người (HR, Manager, Technical Lead)
- Weighted scoring system
- Đánh giá theo từng vòng phỏng vấn
- So sánh với các ứng viên khác
- Export báo cáo đánh giá

**UI Components**:
- EvaluationForm component
- RatingMatrix component
- EvaluationHistory component
- ComparisonChart component

### 4. Bình luận (Comments)
**Mô tả**: Hệ thống bình luận và ghi chú cho ứng viên
**Chi tiết kỹ thuật**:
- Threaded comments với reply functionality
- Mention system (@username)
- Rich text editor với formatting
- File attachments trong comments
- Private vs public comments
- Comment notifications

**UI Components**:
- CommentsSection component
- CommentThread component
- CommentEditor component
- MentionDropdown component

### 5. Tài liệu (Documents)
**Mô tả**: Quản lý tất cả tài liệu liên quan đến ứng viên
**Chi tiết kỹ thuật**:
- Upload multiple files (CV, certificates, portfolio)
- File preview (PDF, images, documents)
- Version control cho documents
- File sharing và permissions
- Document categories và tags
- Download tracking

**API Endpoints**:
```
POST /api/candidates/{id}/documents
GET /api/candidates/{id}/documents
DELETE /api/candidates/{id}/documents/{docId}
```

**UI Components**:
- DocumentManager component
- FileUpload component
- DocumentPreview component
- DocumentVersionHistory component

### 6. Lịch sử (History)
**Mô tả**: Timeline đầy đủ về tất cả hoạt động của ứng viên
**Chi tiết kỹ thuật**:
- Chronological timeline của tất cả activities
- Filter theo loại hoạt động
- Search trong lịch sử
- Export lịch sử ra file
- Audit trail cho compliance

**UI Components**:
- HistoryTimeline component
- ActivityFilter component
- HistorySearch component

### 7. Đặt lịch (Schedule)
**Mô tả**: Quản lý lịch phỏng vấn và meetings
**Chi tiết kỹ thuật**:
- Calendar integration
- Schedule interview với multiple interviewers
- Send calendar invites
- Reschedule và cancel functionality
- Reminder notifications
- Meeting room booking

**API Endpoints**:
```
POST /api/candidates/{id}/schedule
GET /api/candidates/{id}/schedule
PUT /api/candidates/{id}/schedule/{eventId}
```

**UI Components**:
- ScheduleCalendar component
- InterviewScheduler component
- MeetingInvite component

### 8. Chặn/Xóa ứng viên (Block/Delete Candidate)
**Mô tả**: Các thao tác quản lý trạng thái ứng viên
**Chi tiết kỹ thuật**:
- Block candidate (tạm dừng xử lý)
- Soft delete với khôi phục
- Hard delete với xác nhận
- Bulk operations
- Audit trail cho tất cả actions

**UI Components**:
- CandidateActions component
- BlockConfirmModal component
- DeleteConfirmModal component

## Cấu trúc dữ liệu

### Detailed Candidate Profile
```typescript
interface DetailedCandidateProfile {
  id: string;
  basicInfo: PersonalInfo;
  applicationInfo: ApplicationInfo;
  workExperience: WorkExperience[];
  education: Education[];
  skills: Skill[];
  documents: Document[];
  evaluations: Evaluation[];
  comments: Comment[];
  schedule: ScheduleEvent[];
  history: Activity[];
  tags: string[];
  status: CandidateStatus;
  currentStage: InterviewStage;
  rating: number;
  lastActivity: Date;
  createdAt: Date;
  updatedAt: Date;
}

interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  avatar?: string;
  dateOfBirth?: Date;
  gender?: string;
  address: Address;
  socialMedia: SocialMedia;
  emergencyContact: Contact;
}

interface ApplicationInfo {
  position: string;
  department: string;
  appliedDate: Date;
  source: string;
  status: CandidateStatus;
  currentStage: InterviewStage;
  expectedSalary?: number;
  availability?: Date;
  noticePeriod?: number;
}
```

## State Management

### Profile Store
```typescript
interface CandidateProfileStore {
  currentCandidate: DetailedCandidateProfile | null;
  activeTab: ProfileTab;
  loading: boolean;
  error: string | null;
  comments: Comment[];
  documents: Document[];
  evaluations: Evaluation[];
  schedule: ScheduleEvent[];
  history: Activity[];
}
```

## Routing

### Profile Routes
```typescript
const profileRoutes = [
  {
    path: '/candidates/:id',
    component: 'CandidateProfilePage',
    children: [
      { path: '', redirect: 'overview' },
      { path: 'overview', component: 'ProfileOverview' },
      { path: 'emails', component: 'EmailManagement' },
      { path: 'evaluation', component: 'EvaluationSection' },
      { path: 'comments', component: 'CommentsSection' },
      { path: 'documents', component: 'DocumentManager' },
      { path: 'history', component: 'HistoryTimeline' },
      { path: 'schedule', component: 'ScheduleManager' }
    ]
  }
];
```

## Performance Optimization

1. **Lazy Loading**: Load từng tab khi cần thiết
2. **Data Caching**: Cache dữ liệu profile để tránh reload
3. **Optimistic Updates**: Cập nhật UI ngay lập tức
4. **Image Optimization**: Optimize avatar và document images
5. **Virtual Scrolling**: Cho comments và history lists

## Security & Permissions

1. **Role-based Access**: Phân quyền xem/chỉnh sửa theo role
2. **Data Privacy**: Ẩn thông tin nhạy cảm theo permission
3. **Audit Logging**: Log tất cả thao tác quan trọng
4. **File Security**: Secure file upload và download

## Mobile Responsiveness

1. **Responsive Layout**: Tối ưu cho mobile và tablet
2. **Touch-friendly**: UI elements phù hợp với touch
3. **Progressive Web App**: PWA features cho mobile experience
4. **Offline Support**: Cache data cho offline viewing

## Integration Points

1. **Calendar Systems**: Google Calendar, Outlook integration
2. **Email Systems**: SMTP, email service providers
3. **File Storage**: Cloud storage integration
4. **Notification Systems**: Push notifications, email alerts
5. **Analytics**: User behavior tracking và reporting
