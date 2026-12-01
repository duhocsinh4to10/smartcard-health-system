# Smart Healthcare System

## 1. Tên project

**Smart Healthcare System – Hệ thống quản lý y tế bằng thẻ thông minh**

## 2. Tổng quan

Smart Healthcare System là hệ thống hỗ trợ quản lý hoạt động tiếp nhận bệnh nhân tại cơ sở y tế. Hệ thống tập trung vào nhân viên y tế làm việc tại quầy, giúp giảm thao tác thủ công và quản lý tập trung các thông tin:

- Hồ sơ khám của bệnh nhân.
- Danh sách bệnh nhân trong ngày.
- Chi phí khám và trạng thái thanh toán.
- Đơn thuốc do bác sĩ ghi nhận.
- Thông tin bảo hiểm y tế.
- Lịch sử khám và số tiền bệnh nhân đã chi.

Project gồm giao diện web, backend Java Spring Boot và phần Java Card dùng cho thẻ thông minh.

## 3. Đối tượng sử dụng

### Nhân viên y tế tại quầy

Đây là người dùng chính của hệ thống, phụ trách:

- Tạo hồ sơ khám mới.
- Tiếp nhận bệnh nhân.
- Tra cứu danh sách bệnh nhân.
- Kiểm tra thông tin bảo hiểm y tế.
- Thu tiền và ghi nhận thanh toán.
- Ghi nhận đơn thuốc từ bác sĩ.
- Xem lịch sử khám và chi phí đã phát sinh.

### Quản trị viên

- Quản lý nhân viên.
- Quản lý ca làm việc.
- Theo dõi hoạt động của hệ thống.

### Bác sĩ

- Xem danh sách bệnh nhân được phân công.
- Cập nhật chẩn đoán.
- Ghi nhận đơn thuốc.

### Bệnh nhân

- Xem thông tin cá nhân.
- Xem lịch sử khám.
- Xem thông tin bảo hiểm y tế.
- Xem số tiền đã thanh toán.

## 4. Main point của project

Main point của project là xây dựng một quy trình tiếp nhận bệnh nhân rõ ràng, nhanh và chính xác, trong đó nhân viên y tế tại quầy có thể xử lý các nghiệp vụ chính trên một giao diện duy nhất.

Quy trình trọng tâm:

```text
Bệnh nhân đến quầy
        ↓
Tìm hoặc tạo hồ sơ khám
        ↓
Kiểm tra bảo hiểm y tế
        ↓
Xác nhận nội dung khám và chi phí
        ↓
Thu tiền
        ↓
Bác sĩ khám và ghi đơn thuốc
        ↓
Nhân viên cập nhật đơn thuốc, hoàn tất hồ sơ
```

## 5. Input của hệ thống

### Thông tin bệnh nhân

- Họ và tên.
- Ngày sinh hoặc tuổi.
- Giới tính.
- Số điện thoại.
- Địa chỉ.
- Người liên hệ khẩn cấp.
- Mã hồ sơ bệnh nhân.

### Thông tin khám

- Nội dung khám.
- Lý do khám.
- Ngày và giờ khám.
- Bác sĩ phụ trách.
- Khoa/phòng khám.
- Ghi chú tiếp nhận.

### Thông tin bảo hiểm y tế

- Mã thẻ BHYT.
- Ngày bắt đầu hiệu lực.
- Ngày hết hạn.
- Trạng thái thẻ.

Thông tin BHYT có thể được nhập thủ công hoặc đọc từ thẻ thông minh khi thiết bị và Java Card được kết nối.

### Thông tin thanh toán

- Số tiền cần thu.
- Phương thức thanh toán.
- Mã giao dịch hoặc mã biên lai.
- Trạng thái thanh toán.
- Thời gian thanh toán.

### Thông tin đơn thuốc

- Tên thuốc.
- Liều dùng.
- Số lượng.
- Số ngày sử dụng.
- Hướng dẫn sử dụng.
- Ghi chú của bác sĩ.

## 6. Output của hệ thống

- Hồ sơ khám mới được tạo thành công.
- Mã bệnh nhân và mã lượt khám.
- Danh sách bệnh nhân theo ngày.
- Trạng thái tiếp nhận của bệnh nhân.
- Kết quả kiểm tra bảo hiểm y tế.
- Chi phí khám cần thanh toán.
- Trạng thái đã thu tiền hoặc chưa thanh toán.
- Biên lai hoặc thông tin giao dịch.
- Đơn thuốc được lưu vào hồ sơ.
- Lịch sử khám của bệnh nhân.
- Tổng số tiền bệnh nhân đã chi.
- Báo cáo hoạt động của quầy tiếp nhận.

## 7. Chức năng chính

### 7.1. Dashboard quầy tiếp nhận

Dashboard hiển thị:

- Tổng số lượt khám trong ngày.
- Số bệnh nhân đang chờ.
- Tổng số tiền đã thu.
- Số hồ sơ mới.
- Danh sách bệnh nhân hôm nay.
- Các thao tác thường dùng.
- Hoạt động gần đây.

### 7.2. Tạo hồ sơ khám mới

Nhân viên nhập thông tin cơ bản của bệnh nhân, nội dung khám và số tiền cần thu. Sau khi lưu, hệ thống tạo mã hồ sơ và đưa bệnh nhân vào danh sách chờ.

### 7.3. Quản lý danh sách bệnh nhân

Cho phép tìm kiếm theo:

- Tên bệnh nhân.
- Mã hồ sơ.
- Số điện thoại.

Mỗi dòng bệnh nhân hiển thị nội dung khám, trạng thái và chi phí.

### 7.4. Thu tiền

Nhân viên có thể mở chi tiết hồ sơ và ghi nhận bệnh nhân đã thanh toán. Hệ thống cập nhật trạng thái và lưu thời gian giao dịch.

### 7.5. Quản lý đơn thuốc

Đơn thuốc được liên kết với hồ sơ khám và bệnh nhân. Nhân viên có thể xem hoặc cập nhật đơn thuốc theo thông tin do bác sĩ cung cấp.

### 7.6. Quản lý bảo hiểm y tế

Hệ thống hỗ trợ nhập hoặc đọc thông tin thẻ BHYT, tối thiểu gồm mã thẻ, ngày bắt đầu và ngày hết hạn. Bệnh nhân chỉ được xem thông tin bảo hiểm của mình.

## 8. Kiến trúc project

```text
smartcard-healthcare/
├── Smart-Healthcare-System/
│   ├── Hospital-Frontend/       # Giao diện React + Vite
│   └── Hospital-Backend/        # Backend cũ Express/Prisma
├── Java-Healthcare-Backend/     # Backend nghiệp vụ chính bằng Java
├── Java-Card-Applets/           # Java Card applet và giao tiếp APDU
├── PROJECT_OVERVIEW.md          # Tài liệu tổng quan project
└── README.MD                    # Hướng dẫn chạy nhanh
```

### Công nghệ sử dụng

- Java 17.
- Spring Boot.
- Spring Web.
- Spring Validation.
- H2 cho dữ liệu chạy thử.
- PostgreSQL cho môi trường triển khai thực tế.
- React và Vite cho giao diện web.
- TypeScript.
- Java Card cho thẻ thông minh.

## 9. API Java chính

### Lấy danh sách bệnh nhân

```http
GET /api/reception/patients
```

### Tạo hồ sơ khám mới

```http
POST /api/reception/patients
Content-Type: application/json
```

Ví dụ request:

```json
{
  "name": "Nguyễn Văn A",
  "age": 35,
  "phone": "0900000000",
  "reason": "Khám nội tổng quát",
  "amount": 250000
}
```

### Ghi nhận thanh toán

```http
POST /api/reception/patients/{id}/payment
```

## 10. Kết quả cần đạt được

### Kết quả chức năng

- Nhân viên có thể tiếp nhận bệnh nhân từ một màn hình trung tâm.
- Tạo hồ sơ khám mới nhanh và không trùng mã.
- Tìm kiếm bệnh nhân theo nhiều tiêu chí.
- Ghi nhận thanh toán và cập nhật trạng thái chính xác.
- Quản lý được đơn thuốc gắn với hồ sơ khám.
- Hiển thị được thông tin BHYT cần thiết.
- Lưu được lịch sử khám và tổng chi phí.

### Kết quả kỹ thuật

- Java là ngôn ngữ chính cho backend nghiệp vụ.
- API có validation cho dữ liệu đầu vào.
- Giao diện có thể chạy độc lập ở môi trường phát triển.
- Có thể thay H2 bằng PostgreSQL khi triển khai thật.
- Có thể mở rộng kết nối với Java Card để đọc dữ liệu thẻ.

### Kết quả trải nghiệm người dùng

- Giao diện tiếng Việt, dễ sử dụng.
- Nhân viên nhìn thấy ngay các chỉ số quan trọng trong ngày.
- Các nghiệp vụ thường dùng được đặt ở vị trí dễ truy cập.
- Trạng thái bệnh nhân và thanh toán được phân biệt rõ ràng.
- Giao diện có khả năng thích ứng với màn hình nhỏ.

## 11. Tiêu chí hoàn thành

Project được xem là đạt yêu cầu khi:

- Người dùng tạo được hồ sơ bệnh nhân mới.
- Hồ sơ xuất hiện trong danh sách bệnh nhân.
- Người dùng mở được chi tiết hồ sơ.
- Người dùng ghi nhận được thanh toán.
- Trạng thái thanh toán thay đổi thành “Đã thanh toán”.
- API Java trả về dữ liệu hợp lệ.
- Dữ liệu BHYT có thể được kiểm tra.
- Đơn thuốc được liên kết với bệnh nhân.
- Frontend build thành công.
- Backend Java chạy được với Java 17 và Maven.

## 12. Hướng phát triển tiếp theo

- Kết nối frontend trực tiếp với Java API thay cho dữ liệu mẫu.
- Thêm đăng nhập và phân quyền theo vai trò.
- Kết nối PostgreSQL.
- Tích hợp máy đọc thẻ thông minh.
- In biên lai thanh toán.
- Thêm báo cáo doanh thu theo ngày, tuần và tháng.
- Thêm lịch sử thay đổi hồ sơ để dễ kiểm tra.
- Thêm kiểm thử tự động cho API và giao diện.

