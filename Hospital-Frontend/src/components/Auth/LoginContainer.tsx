// src/pages/LoginContainer.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthService from '../../services/AuthService';
import Login from './Login';
import { useAuth } from '../../context/AuthContext';

export const USER_ROLES = {
  DOCTOR: "DOCTOR",
  ADMIN: "ADMIN",
  NURSE: "NURSE",
  PATIENT: "PATIENT"
};

const LoginContainer: React.FC = () => {
  const [message, setMessage] = useState<string>('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (email: string, password: string) => {
    try {
      const result = await AuthService.login(email, password);

      // Ensure token and role are defined before proceeding
      if (result.token && result.staffDetails.role) {
        login(
          {
            username: result.staffDetails.name,
            email,
            role: result.staffDetails.role
          },
          result.token // Also pass the token here
        );

        setMessage('Đăng nhập thành công! Đang chuyển đến trang tổng quan...');

        // Redirect based on role
        if (result.staffDetails.role === USER_ROLES.DOCTOR) {
          navigate('/doctor-dashboard');
        } else if (result.staffDetails.role === USER_ROLES.ADMIN) {
          navigate('/admin-dashboard');
        } else if (result.staffDetails.role === USER_ROLES.NURSE) {
          navigate('/nurse-dashboard');
        } else if (result.staffDetails.role === USER_ROLES.PATIENT) {  // Add this check for patients
          navigate('/patient-dashboard');
        }else {
          navigate('/');
        }
      } else {
        setMessage('Đăng nhập thất bại: không nhận được mã xác thực hoặc vai trò.');
      }
    } catch (error: any) {
      setMessage(error.response?.data?.message || 'Đăng nhập thất bại.');
    }
  };

  return <Login handleLogin={handleLogin} message={message} />;
};

export default LoginContainer;
