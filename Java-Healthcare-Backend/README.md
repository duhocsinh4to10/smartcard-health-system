# Java Healthcare Backend

Backend nghiệp vụ chính cho quầy tiếp nhận, viết bằng Java 17 + Spring Boot.

- `GET /api/reception/patients` — danh sách bệnh nhân
- `POST /api/reception/patients` — tạo hồ sơ khám mới
- `POST /api/reception/patients/{id}/payment` — ghi nhận đã thanh toán

Chạy bằng `mvn spring-boot:run` tại thư mục này. Dữ liệu mẫu dùng H2 để chạy thử nhanh; có thể thay datasource bằng PostgreSQL khi triển khai thật.
