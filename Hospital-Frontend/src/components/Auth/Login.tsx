// src/pages/Login.tsx
import React, { useState } from 'react';
import { Form, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

interface LoginProps {
  handleLogin: (email: string, password: string) => void;
  message: string;
}

const Login: React.FC<LoginProps> = ({ handleLogin, message }) => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleLogin(email, password);
  };

  return (
    <section className="auth-card">
      <h1>Đăng nhập</h1>
      <Form onSubmit={onSubmit}>
                <Form.Group controlId="formBasicEmail">
                  <Form.Label>Địa chỉ email</Form.Label>
                  <Form.Control
                    type="email"
                    autoComplete="email"
                    placeholder="Nhập email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </Form.Group>

                <Form.Group controlId="formBasicPassword" className="mt-3">
                  <Form.Label>Mật khẩu</Form.Label>
                  <Form.Control
                    type="password"
                    autoComplete="current-password"
                    placeholder="Nhập mật khẩu"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </Form.Group>

                <div className="d-grid gap-2 mt-4">
                  <Button variant="primary" type="submit">
                    Đăng nhập
                  </Button>
                </div>
              </Form>
      {message && <p role="status" className="mt-3">{message}</p>}
      <div className="mt-4"><Link to="/register">Tạo tài khoản bệnh nhân</Link></div>
    </section>
  );
};

export default Login;
