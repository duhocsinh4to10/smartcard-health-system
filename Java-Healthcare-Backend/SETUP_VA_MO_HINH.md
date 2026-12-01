# Smart Healthcare System – Phân tích, Setup và Mô hình

> Tài liệu được lập từ `PROJECT_OVERVIEW.md` và đã đối chiếu với source code hiện tại. Một số bước bên dưới là kế hoạch phát triển tiếp theo.

## 1. Tóm tắt overview

- **Mục tiêu:** quản lý quy trình tiếp nhận bệnh nhân tại quầy: tạo hồ sơ, kiểm tra BHYT, thu tiền, ghi đơn thuốc, lưu lịch sử khám.
- **Người dùng chính:** nhân viên quầy. Ngoài ra có quản trị viên, bác sĩ và bệnh nhân (chỉ xem).
- **Kiến trúc:**
  - Frontend: React + Vite + TypeScript (`Hospital-Frontend`).
  - Backend nghiệp vụ mới: Spring Boot, Java 17, H2 (dev) / PostgreSQL (prod) (`Java-Healthcare-Backend`).
  - Backend cũ: Express/Prisma (`Hospital-Backend`).
  - Thẻ thông minh: Java Card applet, giao tiếp APDU (`Java-Card-Applets`).
- **Hiện trạng:**
  - API Java mới có 3 endpoint: `GET/POST /api/reception/patients`, `POST /api/reception/patients/{id}/payment`.
  - Frontend vẫn dùng dữ liệu mẫu.
  - Chưa có đăng nhập, phân quyền, PostgreSQL, máy đọc thẻ.
- **Khoảng trống cần lưu ý:** request tạo hồ sơ chỉ có `name, age, phone, reason, amount`; bệnh nhân và lượt khám đang gộp làm một. Chưa có BHYT, đơn thuốc, bác sĩ, khoa phòng dù overview yêu cầu.

## 2. Các bước setup

1. **Cài công cụ:** JDK 17, Maven 3.9+, Node.js 18+, Git. Phần Java Card cần thêm JavaCard Development Kit hoặc jCardSim để giả lập khi chưa có đầu đọc thẻ.
2. **Clone repo:**
   ```bash
   git clone <repo-url>
   cd <thư-mục-gốc>
   ```
3. **Chạy backend Java** từ thư mục gốc repository:
   ```bash
   cd Java-Healthcare-Backend
   mvn clean spring-boot:run
   ```
   Mặc định dùng H2. Kiểm tra: `curl http://localhost:8080/api/reception/patients`
4. **Chạy frontend:**
   ```bash
   cd Hospital-Frontend
   npm install
   npm run dev
   ```
5. **Kết nối frontend với API Java:** thay dữ liệu mẫu bằng lời gọi API, cấu hình CORS hoặc proxy trong Vite.
6. **`Hospital-Backend` hiện là backend cũ** (Express/Prisma), giữ lại để tham khảo hoặc chuyển đổi dần sang Java; không chạy đồng thời nếu không cần để tránh trùng nghiệp vụ.
7. **Chuyển sang PostgreSQL:** thêm profile `application-prod.yml`, dùng Flyway quản lý schema.

## 3. Mô hình dữ liệu đề xuất

Tách **Patient** (người) khỏi **Visit** (lượt khám) để có quan hệ 1-nhiều, phục vụ lịch sử khám và tổng chi phí.

```mermaid
erDiagram
    PATIENT ||--o{ VISIT : "có"
    PATIENT ||--o{ INSURANCE : "sở hữu"
    PATIENT ||--o| SMART_CARD : "được cấp"
    VISIT }o--|| DEPARTMENT : "thuộc"
    VISIT }o--o| STAFF : "bác sĩ phụ trách"
    VISIT ||--o{ PAYMENT : "thanh toán"
    VISIT ||--o| PRESCRIPTION : "có"
    PRESCRIPTION ||--|{ PRESCRIPTION_ITEM : "gồm"
    STAFF ||--o{ AUDIT_LOG : "thực hiện"

    PATIENT {
        long id PK
        string code UK "mã hồ sơ"
        string fullName
        date birthDate
        string gender
        string phone
        string address
        string emergencyContact
    }
    VISIT {
        long id PK
        string visitCode UK
        long patientId FK
        string reason
        datetime visitTime
        decimal fee
        enum status "WAITING|IN_EXAM|DONE|CANCELLED"
        enum paymentStatus "UNPAID|PAID"
    }
    INSURANCE {
        long id PK
        string cardNumber UK
        date validFrom
        date validTo
        enum status
    }
    PAYMENT {
        long id PK
        long visitId FK
        decimal amount
        string method
        string receiptNo
        datetime paidAt
    }
    PRESCRIPTION_ITEM {
        long id PK
        string drugName
        string dosage
        int quantity
        int days
        string instruction
    }
    STAFF {
        long id PK
        string username UK
        enum role "RECEPTIONIST|DOCTOR|ADMIN"
    }
    SMART_CARD {
        long id PK
        string cardUid UK
        long patientId FK
    }
```

### Quy tắc nghiệp vụ đưa vào model

- Mã hồ sơ và mã lượt khám là duy nhất, sinh tự động.
- Trạng thái lượt khám đi theo chiều `WAITING → IN_EXAM → DONE`.
- Không cho thanh toán hai lần cho cùng một lượt khám.
- BHYT hợp lệ khi `validFrom ≤ hôm nay ≤ validTo`.
- Bệnh nhân chỉ xem được dữ liệu của chính mình.
- Mọi thay đổi hồ sơ ghi vào `AUDIT_LOG`.

## 4. Các bước xây dựng tiếp theo

1. Tạo JPA entity và repository theo ERD, thêm Flyway migration.
2. Tách service: `PatientService`, `VisitService`, `PaymentService`, `InsuranceService`, `PrescriptionService`.
3. Mở rộng API (giữ tương thích 3 endpoint cũ):
   - `GET /api/reception/patients?q=` – tìm theo tên, mã, số điện thoại.
   - `GET /api/patients/{id}/visits` – lịch sử khám.
   - `POST /api/visits/{id}/prescription` – ghi đơn thuốc.
   - `GET /api/insurance/{cardNumber}/validate` – kiểm tra BHYT.
   - `GET /api/reports/daily` – số liệu dashboard.
4. Thêm validation (`@Valid`) và xử lý lỗi tập trung bằng `@ControllerAdvice`.
5. Thêm Spring Security với JWT, phân quyền theo vai trò.
6. Nối frontend với API thật.
7. Java Card: giao tiếp APDU để đọc mã thẻ, mã BHYT, xác thực PIN. Chỉ lưu định danh và BHYT trên thẻ; dữ liệu y tế chi tiết để trong database.
8. Viết test (JUnit/MockMvc cho API, Vitest cho UI), sau đó kiểm tra theo tiêu chí hoàn thành ở mục 11 của overview.

## 5. Trạng thái hiện tại và hạn chế

- Frontend đã có dashboard quầy tiếp nhận và dữ liệu mẫu để thao tác thử.
- Frontend chưa gọi trực tiếp Java API; cần hoàn thiện bước kết nối API.
- Java backend hiện mới có các API danh sách bệnh nhân, tạo hồ sơ và ghi nhận thanh toán.
- Chưa có đầy đủ entity JPA, migration PostgreSQL, đăng nhập/phân quyền, BHYT, đơn thuốc và Java Card reader.
- Cần cài JDK 17 và Maven trước khi chạy backend Java.

## 6. Bước tiếp theo

- Viết code entity và migration SQL.
- Hoàn thiện ERD.
- Thiết kế lệnh APDU cho Java Card.
- Đối chiếu và kiểm thử trực tiếp trên source code hiện có.
