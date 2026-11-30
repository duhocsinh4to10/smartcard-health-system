import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar as ReactBootstrapNavbar, Container, Nav, NavDropdown } from 'react-bootstrap';

const Navbar: React.FC = () => {
  const { user, logout, isAuthenticated } = useAuth(); // Access context
  const navigate = useNavigate();
  
  const handleLogout = () => {
    logout(); // Call the logout function from context
    navigate('/login'); // Redirect to login page
  };

  // Determine the appropriate dashboard link based on user role
  const getDashboardLink = () => {
    if (user?.role === 'DOCTOR') {
      return '/doctor-dashboard';
    } else if (user?.role === 'ADMIN') {
      return '/admin-dashboard';
    } else if (user?.role === 'NURSE') {
      return '/nurse-dashboard';
    } else if (user?.role === 'PATIENT') {
      return '/patient-dashboard';
    } else {
      return '/'; // Default to home page if role is undefined or unrecognized
    }
  };

  // Links based on user roles
  const renderLinksByRole = () => {
    if (user?.role === 'DOCTOR') {
      return (
        <>
          <Nav.Link as={Link} to="/doctor-dashboard">Tổng quan bác sĩ</Nav.Link>
          <Nav.Link as={Link} to="/doctor-appointments">Lịch hẹn của tôi</Nav.Link>
          <Nav.Link as={Link} to="/patient-list">Quản lý bệnh nhân</Nav.Link>
        </>
      );
    } else if (user?.role === 'ADMIN') {
      return (
        <>
          <Nav.Link as={Link} to="/admin-dashboard">Tổng quan quản trị</Nav.Link>
          <Nav.Link as={Link} to="/staff-list">Quản lý nhân viên</Nav.Link>
          <Nav.Link as={Link} to="/admin-patients">Danh sách bệnh nhân</Nav.Link>
        </>
      );
    } else if (user?.role === 'NURSE') {
      return (
        <>
          <Nav.Link as={Link} to="/nurse-dashboard">Tổng quan điều dưỡng</Nav.Link>
          <Nav.Link as={Link} to="/patient-list">Quản lý bệnh nhân</Nav.Link>
        </>
      );
    } else if (user?.role === 'PATIENT') {
      return (
        <>
          <Nav.Link as={Link} to="/patient-dashboard">Tổng quan bệnh nhân</Nav.Link>
          <Nav.Link as={Link} to="/doctor-list">Danh sách bác sĩ</Nav.Link>
          <Nav.Link as={Link} to="/appointments">Lịch hẹn</Nav.Link>
          <Nav.Link as={Link} to="/insurance">Quản lý bảo hiểm</Nav.Link>
          <Nav.Link as={Link} to="/payment-list">Lịch sử thanh toán</Nav.Link>
        </>
      );
    } else {
      return null; // If role is undefined or not recognized
    }
  };

  return (
    <ReactBootstrapNavbar className="brand-bar" variant="light" collapseOnSelect expand="lg" sticky="top">
      <Container>
        {/* Logo click directs to the appropriate dashboard based on user role */}
        <ReactBootstrapNavbar.Brand as={Link} to={getDashboardLink()}>
          <img src="/the-y-te.png" alt="" /><span>Thẻ y tế</span>
        </ReactBootstrapNavbar.Brand>
        <ReactBootstrapNavbar.Toggle label="Mở hoặc đóng trình đơn" aria-controls="basic-navbar-nav" />
        <ReactBootstrapNavbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            {!isAuthenticated ? (
              <>
                <Nav.Link as={Link} to="/login">Đăng nhập</Nav.Link>
                <Nav.Link as={Link} to="/register">Đăng ký</Nav.Link>
              </>
            ) : (
              <>
                
                {renderLinksByRole()} {/* Render role-based links */}
                <NavDropdown align="end" title={user?.username || 'Tài khoản'} id="account-menu">
                  <NavDropdown.Header>{{ ADMIN: 'Quản trị viên', DOCTOR: 'Bác sĩ', NURSE: 'Điều dưỡng', PATIENT: 'Bệnh nhân' }[user?.role || '']}</NavDropdown.Header>
                  <NavDropdown.Item as={Link} to="/profile">Hồ sơ cá nhân</NavDropdown.Item>
                <NavDropdown.Item onClick={handleLogout}>Đăng xuất</NavDropdown.Item></NavDropdown>
              </>
            )}
          </Nav>
        </ReactBootstrapNavbar.Collapse>
      </Container>
    </ReactBootstrapNavbar>
  );
};

export default Navbar;
