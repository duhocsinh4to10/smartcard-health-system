import React, { useState } from 'react';
import { Form, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

interface RegisterProps {
  handleRegister: (username: string, email: string, password: string) => void;
  message: string;
}

const Register: React.FC<RegisterProps> = ({ handleRegister, message }) => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleRegister(username, email, password);
  };

  return (
    <section className="auth-card">
      <h1>Đăng ký</h1>
      <Form onSubmit={onSubmit}>
            <Form.Group controlId="formBasicUsername" className="mb-3">
              <Form.Label>Tên người dùng</Form.Label>
              <Form.Control
                type="text"
                placeholder="Nhập tên người dùng"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group controlId="formBasicEmail" className="mb-3">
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

            <Form.Group controlId="formBasicPassword" className="mb-3">
              <Form.Label>Mật khẩu</Form.Label>
              <Form.Control
                type="password"
                    autoComplete="new-password"
                placeholder="Nhập mật khẩu"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </Form.Group>

            <Button variant="primary" type="submit" className="w-100">
              Đăng ký
            </Button>
          </Form>
      {message && <p role="status" className="mt-3">{message}</p>}
      <div className="mt-4"><Link to="/login">Đã có tài khoản? Đăng nhập</Link></div>
    </section>
  );
};

export default Register;
