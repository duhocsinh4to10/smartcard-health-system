import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthService from '../../services/AuthService';
import Register from './Register'; // Presentational component

const RegisterContainer: React.FC = () => {
  const [message, setMessage] = useState<string>('');
  const navigate = useNavigate(); // Hook for navigating programmatically


  const handleRegister = async (username: string, email: string, password: string) => {
    try {
      await AuthService.register(username, email, password);
      setMessage('Đăng ký thành công! Đang chuyển đến trang đăng nhập...');
      navigate('/login');
    } catch (error: any) {
      console.log(error);
      setMessage(error.response?.data?.message || 'Đăng ký thất bại.');
    }
  };

  return <Register handleRegister={handleRegister} message={message} />;
};

export default RegisterContainer;
