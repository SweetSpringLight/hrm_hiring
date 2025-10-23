# Danh sách ứng viên (Candidate List)

## Tổng quan
Module quản lý danh sách ứng viên là trung tâm của hệ thống tuyển dụng, cung cấp các chức năng toàn diện để quản lý, tìm kiếm, lọc và thao tác với dữ liệu ứng viên.

## Chức năng chính

### 1. Tìm kiếm ứng viên (Search Candidates)
**Mô tả**: Cho phép tìm kiếm ứng viên theo nhiều tiêu chí khác nhau
**Chi tiết kỹ thuật**:
- Tìm kiếm theo tên, email, số điện thoại
- Tìm kiếm theo vị trí ứng tuyển, kỹ năng
- Tìm kiếm full-text trong CV và mô tả
- Tìm kiếm theo ngày ứng tuyển
- Hỗ trợ tìm kiếm nâng cao với nhiều điều kiện

**API Endpoints**:
```
GET /api/candidates/search?q={query}&filters={filters}
GET /api/candidates/advanced-search
```

**UI Components**:
- SearchInput component với autocomplete
- AdvancedSearchModal component
- SearchFilters component

### 2. Lọc ứng viên theo từng yêu cầu (Filter Candidates)
**Mô tả**: Hệ thống lọc đa chiều cho phép tinh chỉnh kết quả tìm kiếm
**Chi tiết kỹ thuật**:
- Lọc theo trạng thái ứng tuyển (Đã nộp, Đang xem xét, Đã phỏng vấn, etc.)
- Lọc theo vị trí công việc
- Lọc theo ngành nghề và cấp bậc
- Lọc theo trình độ học vấn
- Lọc theo kinh nghiệm làm việc
- Lọc theo ngày ứng tuyển
- Lọc theo nguồn ứng viên
- Lọc theo đánh giá (rating)

**UI Components**:
- FilterPanel component
- FilterChip component
- FilterDropdown component
- DateRangePicker component

### 3. Sắp xếp ứng viên theo yêu cầu (Sort Candidates)
**Mô tả**: Các tùy chọn sắp xếp linh hoạt cho danh sách ứng viên
**Chi tiết kỹ thuật**:
- Sắp xếp theo ngày ứng tuyển (mới nhất/cũ nhất)
- Sắp xếp theo tên (A-Z, Z-A)
- Sắp xếp theo điểm đánh giá
- Sắp xếp theo mức độ phù hợp với vị trí
- Sắp xếp theo trạng thái ứng tuyển
- Sắp xếp tùy chỉnh (drag & drop)

**UI Components**:
- SortDropdown component
- SortableList component

### 4. Xuất danh sách ứng viên ra file Excel (Export to Excel)
**Mô tả**: Chức năng xuất dữ liệu ứng viên ra file Excel với nhiều tùy chọn
**Chi tiết kỹ thuật**:
- Xuất toàn bộ danh sách hoặc theo bộ lọc
- Tùy chọn các trường dữ liệu cần xuất
- Định dạng Excel với styling
- Hỗ trợ xuất bất đồng bộ cho danh sách lớn
- Thông báo email khi hoàn thành xuất

**API Endpoints**:
```
POST /api/candidates/export
GET /api/candidates/export/{jobId}/download
```

**UI Components**:
- ExportModal component
- ExportProgress component

### 5. Lựa chọn nhiều ứng viên (Multi-select)
**Mô tả**: Chức năng chọn và thao tác hàng loạt trên nhiều ứng viên
**Chi tiết kỹ thuật**:
- Checkbox selection với select all/none
- Bulk actions: gửi email, thay đổi trạng thái, xóa, chuyển vòng
- Hiển thị số lượng đã chọn
- Undo/Redo cho các thao tác hàng loạt

**UI Components**:
- BulkActionBar component
- BulkActionModal component
- SelectionCounter component

### 6. Thêm/Sửa/Xóa ứng viên (CRUD Operations)
**Mô tả**: Các thao tác cơ bản để quản lý thông tin ứng viên

#### Thêm ứng viên
- Form nhập thông tin chi tiết
- Upload CV và tài liệu
- Validation dữ liệu
- Tự động phân loại và gắn tag

#### Sửa ứng viên
- Form chỉnh sửa với pre-filled data
- Lịch sử thay đổi (audit trail)
- Permission-based editing

#### Xóa ứng viên
- Soft delete với khôi phục
- Xác nhận trước khi xóa
- Xóa hàng loạt

**API Endpoints**:
```
POST /api/candidates
PUT /api/candidates/{id}
DELETE /api/candidates/{id}
GET /api/candidates/{id}/history
```

**UI Components**:
- CandidateForm component
- CandidateModal component
- DeleteConfirmModal component

### 7. Import ứng viên bằng file Excel (Import from Excel)
**Mô tả**: Chức năng import hàng loạt ứng viên từ file Excel
**Chi tiết kỹ thuật**:
- Upload file Excel với validation
- Mapping các cột dữ liệu
- Preview dữ liệu trước khi import
- Xử lý lỗi và báo cáo chi tiết
- Template Excel mẫu để download

**API Endpoints**:
```
POST /api/candidates/import
GET /api/candidates/import/template
GET /api/candidates/import/{jobId}/status
```

**UI Components**:
- ImportModal component
- ImportMapping component
- ImportPreview component
- ImportResult component

## Cấu trúc dữ liệu

### Candidate Model
```typescript
interface Candidate {
  id: string;
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    dateOfBirth?: Date;
    address?: string;
  };
  applicationInfo: {
    position: string;
    department: string;
    appliedDate: Date;
    source: string;
    status: CandidateStatus;
    currentStage: string;
    rating?: number;
  };
  documents: {
    cv: string;
    coverLetter?: string;
    certificates?: string[];
  };
  skills: string[];
  experience: WorkExperience[];
  education: Education[];
  tags: string[];
  notes: string;
  createdAt: Date;
  updatedAt: Date;
}
```

## State Management

### Pinia Store Structure
```typescript
interface CandidateListStore {
  candidates: Candidate[];
  filteredCandidates: Candidate[];
  selectedCandidates: string[];
  filters: FilterState;
  sortBy: SortOption;
  searchQuery: string;
  pagination: PaginationState;
  loading: boolean;
  error: string | null;
}
```

## Routing

### Routes Structure
```typescript
const routes = [
  {
    path: '/candidates',
    component: 'CandidateListPage',
    children: [
      { path: '', component: 'CandidateListView' },
      { path: 'add', component: 'AddCandidateView' },
      { path: ':id/edit', component: 'EditCandidateView' },
      { path: 'import', component: 'ImportCandidateView' }
    ]
  }
];
```

## Performance Considerations

1. **Virtual Scrolling**: Sử dụng virtual scrolling cho danh sách lớn
2. **Lazy Loading**: Load dữ liệu theo trang
3. **Debounced Search**: Debounce tìm kiếm để tránh quá nhiều API calls
4. **Caching**: Cache kết quả tìm kiếm và bộ lọc
5. **Optimistic Updates**: Cập nhật UI ngay lập tức cho UX tốt hơn

## Security & Permissions

1. **Role-based Access**: Phân quyền theo vai trò người dùng
2. **Data Validation**: Validation nghiêm ngặt ở cả frontend và backend
3. **Audit Trail**: Ghi log tất cả thao tác quan trọng
4. **Data Encryption**: Mã hóa dữ liệu nhạy cảm

## Testing Strategy

1. **Unit Tests**: Test các utility functions và components
2. **Integration Tests**: Test API integration
3. **E2E Tests**: Test user workflows
4. **Performance Tests**: Test với dữ liệu lớn

## Accessibility

1. **Keyboard Navigation**: Hỗ trợ điều hướng bằng bàn phím
2. **Screen Reader**: Tương thích với screen reader
3. **ARIA Labels**: Sử dụng ARIA labels phù hợp
4. **Color Contrast**: Đảm bảo độ tương phản màu sắc
