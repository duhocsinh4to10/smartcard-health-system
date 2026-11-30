# Hệ thống Y tế Thẻ Thông Minh

Ứng dụng quản lý bệnh viện và hồ sơ y tế, kết hợp frontend React, backend Express, PostgreSQL và Prisma. Hệ thống hỗ trợ các vai trò quản trị viên, bác sĩ, điều dưỡng và bệnh nhân.

## Công nghệ

- Frontend: React, Vite, TypeScript
- Backend: Node.js, Express, TypeScript
- Cơ sở dữ liệu: PostgreSQL
- ORM: Prisma
- Xác thực: JWT
- Java Card: applet và client mô phỏng nằm trong thư mục riêng của workspace

## Chạy local

Yêu cầu Node.js 18+ và Docker Desktop.

```powershell
npm run install:all
if (!(Test-Path Hospital-Backend/.env)) { Copy-Item Hospital-Backend/.env.example Hospital-Backend/.env }
npm run db:up
npm run db:migrate
npm run db:seed
```

Đặt `JWT_SECRET` trong `Hospital-Backend/.env` thành một chuỗi ngẫu nhiên riêng trước khi đăng nhập.

Mở hai terminal để chạy ứng dụng:

```powershell
npm run dev:backend
npm run dev:frontend
```

Địa chỉ local:

- Giao diện: `http://localhost:5173`
- API: `http://localhost:3000`
- Kiểm tra API: `http://localhost:3000/health`
- Prisma Studio: `npm run db:studio`

## Tài khoản mẫu

Sau khi chạy `npm run db:seed`:

```text
Quản trị viên: admin@local.test / Password123!
Bác sĩ:         doctor@local.test / Password123!
Điều dưỡng:     nurse@local.test / Password123!
Bệnh nhân:      patient@local.test / Password123!
```

## Cấu trúc chính

```text
Hospital-Backend/       API Express và Prisma
Hospital-Frontend/      Giao diện React/Vite
docker-compose.yml       PostgreSQL local
```

## Biến môi trường

Sao chép `Hospital-Backend/.env.example` thành `.env` rồi cấu hình `DATABASE_URL` và `JWT_SECRET`. Không commit `.env` hoặc khóa bí mật lên Git.

## Kiểm tra bản local

Khi PostgreSQL và API đang chạy với dữ liệu mẫu, dùng `npm --prefix Hospital-Backend test` để kiểm tra đăng nhập, đặt và hủy lịch, cùng đầu vào API thanh toán. Dùng `npm run build` để biên dịch cả hai ứng dụng.

Để thử Stripe Checkout, cấu hình `STRIPE_SECRET_KEY`, `STRIPE_PRICE_ID` của cùng môi trường thử nghiệm và `FRONTEND_ORIGIN` trong backend. Khi triển khai web qua HTTPS, cấu hình `NODE_ENV=production` và `TRUST_PROXY` theo địa chỉ reverse proxy kết thúc TLS.

Các lịch khám và hợp đồng bảo hiểm cũ có thể thiếu mã chủ sở hữu. Cần đối chiếu mã bệnh nhân trước khi gán để các bản ghi này hiển thị trong tài khoản cá nhân.
