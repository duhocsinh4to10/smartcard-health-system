import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import QRCode from 'qrcode';

const Profile: React.FC = () => {
  const { isAuthenticated, user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [qrCodeData, setQrCodeData] = useState<string | null>(null);

  // Generate QR code for the user profile
  useEffect(() => {
    if (user && user.email) {
      QRCode.toDataURL(user.email)
        .then((url: string) => setQrCodeData(url))
        .catch((err: Error) => console.error('QR Code generation error: ', err));
    }
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!isAuthenticated) {
    return <div>Vui lòng đăng nhập để xem hồ sơ.</div>;
  }

  return (
    <div>
      <h2>Hồ sơ cá nhân</h2>
      <p>Tên người dùng: {user?.username}</p>
      <p>Email: {user?.email}</p>
      
      {/* Display QR Code */}
      {qrCodeData && (
        <div>
          <h3>Mã QR địa chỉ email:</h3>
          <img src={qrCodeData} alt="Mã QR" />
        </div>
      )}

      <button onClick={handleLogout}>Đăng xuất</button>
    </div>
  );
};

export default Profile;
