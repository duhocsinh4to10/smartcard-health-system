# React + TypeScript + Vite

Giao diện hệ thống dùng React, TypeScript và Vite. Trong quá trình phát triển, Vite tự cập nhật giao diện khi lưu tệp. Xem [hướng dẫn chạy local](../README.md) để kết nối API và đăng nhập bằng tài khoản mẫu.

Hai trình bổ trợ React cho Vite gồm

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) dùng [Babel](https://babeljs.io/) để cập nhật nhanh khi phát triển
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) dùng [SWC](https://swc.rs/) để cập nhật nhanh khi phát triển

## Mở rộng cấu hình ESLint

Có thể bật các quy tắc dùng thông tin kiểu TypeScript trước khi triển khai ứng dụng.

- Đặt `parserOptions` trong `languageOptions` theo ví dụ dưới đây.

```js
export default tseslint.config({
  languageOptions: {
    // các tùy chọn khác
    parserOptions: {
      project: ['./tsconfig.node.json', './tsconfig.app.json'],
      tsconfigRootDir: import.meta.dirname,
    },
  },
})
```

- Thay `tseslint.configs.recommended` bằng `tseslint.configs.recommendedTypeChecked` hoặc `tseslint.configs.strictTypeChecked`
- Có thể thêm `...tseslint.configs.stylisticTypeChecked`
- Cài [eslint-plugin-react](https://github.com/jsx-eslint/eslint-plugin-react) và cập nhật cấu hình.

```js
// eslint.config.js
import react from 'eslint-plugin-react'

export default tseslint.config({
  // Đặt phiên bản React
  settings: { react: { version: '18.3' } },
  plugins: {
    // Bật trình bổ trợ React
    react,
  },
  rules: {
    // các quy tắc khác
    // Bật các quy tắc khuyến nghị
    ...react.configs.recommended.rules,
    ...react.configs['jsx-runtime'].rules,
  },
})
```
