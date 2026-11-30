import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const HomePage: React.FC = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  

  const handleLogout = () => {
   
    logout();
    navigate('/login'); // Redirect to login page after logout
  };
 
  const handleProfile = ()=>{
  navigate('/profile');
  }
  
 
  return (
    
    <div>
      <h1>Hệ thống Y tế Thẻ Thông Minh</h1>
      <p>Quản lý hồ sơ, lịch khám và dịch vụ y tế trên một nền tảng.</p>
      {isAuthenticated ? (
        <>
          <p>Bạn đã đăng nhập.</p>
          <button onClick={handleLogout}>Đăng xuất</button>
          
          <button onClick={handleProfile}>Hồ sơ cá nhân</button>
        </>
      ) : (
        <>
          <p>Vui lòng đăng nhập để truy cập hồ sơ và các tính năng khác.</p>
          <button onClick={() => navigate('/login')}>Đăng nhập</button>
        </>
      )}
    </div>
  );
};

export default HomePage;
