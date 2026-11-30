import { displayLabel } from '../services/display';
import { apiFetch } from '../services/api';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Button, Container, Row, Col } from 'react-bootstrap';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const phoneNumberRegex = /^\+?\d{9,15}$/;

// Validation schema using Yup with custom phone number validation
const validationSchema = Yup.object().shape({
  name: Yup.string()
    .matches(/^[\p{L}\p{M}\s]+$/u, 'Họ tên chỉ gồm chữ cái và khoảng trắng.')
    .required('Vui lòng nhập họ tên.'),
  email: Yup.string()
    .email('Địa chỉ email chưa hợp lệ.')
    .required('Vui lòng nhập email.'),
  password: Yup.string()
    .min(6, 'Mật khẩu cần ít nhất 6 ký tự.')
    .required('Vui lòng nhập mật khẩu.'),
  contactInformation: Yup.string()
    .matches(phoneNumberRegex, 'Vui lòng nhập số điện thoại hợp lệ.')
    .required('Vui lòng nhập số điện thoại.'),
  role: Yup.string().required('Vui lòng chọn vai trò.'),
  department: Yup.string().required('Vui lòng chọn khoa.'),
});

// List of hospital departments
const departments = [
  'Admin',
  'Cardiology',
  'Neurology',
  'Orthopedics',
  'Pediatrics',
  'Radiology',
  'Oncology',
  'Gynecology',
  'Emergency',
  'Dermatology',
  'Anesthesiology',
];

interface IStaff {
  name: string;
  email: string;
  password: string;
  role: string;
  contactInformation: string;
  department: string;
}

const roles = ['DOCTOR', 'NURSE', 'ADMIN'];

const StaffManagementPage: React.FC = () => {
  const navigate = useNavigate();

  const initialValues: IStaff = {
    name: '',
    email: '',
    password: '',
    role: '',
    contactInformation: '',
    department: '',
  };

  const handleCreateStaff = async (values: IStaff) => {
    try {
      const response = await apiFetch('/api/v1/staff', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      });
  
      if (response.status === 409) { // Handle conflict error (email already exists)
        throw new Error('Email này đã được đăng ký.');
      }
  
      if (!response.ok) {
        throw new Error('Chưa tạo được nhân viên.');
      }
  
      // Show success toast notification
      toast.success('Đã thêm nhân viên.', {
        position: 'top-right',
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
  
      // Redirect to staff list after a short delay (after the toast closes)
      setTimeout(() => {
        navigate('/staff-list');
      }, 3000);
  
    } catch (error) {
      // Narrowing down the type of error
      if (error instanceof Error) {
        // Show error toast notification
        toast.error(error.message, {
          position: 'top-right',
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });
      } else {
        // Fallback message for unknown error types
        toast.error('Đã xảy ra lỗi. Vui lòng thử lại.', {
          position: 'top-right',
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });
      }
    }
  };
  

  return (
    <Container 
      fluid 
      className="d-flex justify-content-center align-items-center" 
      style={{ backgroundColor: '#f5f9f6', minHeight: '100vh' }}
    >
      <ToastContainer /> {/* Include Toast Container for displaying toasts */}
      <Row className="justify-content-center w-100">
        <Col xs={12} md={8} lg={6}>
          <div 
            className="p-4 p-md-5 shadow-lg" 
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '15px',
              maxWidth: '100%',
              width: '100%',
            }}
          >
            <h2 className="text-center mb-4" style={{ color: '#08796e' }}>
              Thêm nhân viên
            </h2>

            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleCreateStaff}
            >
              {({
                handleChange,
                handleSubmit,
                values,
                errors,
                touched,
                handleBlur,
              }) => (
                <Form noValidate onSubmit={handleSubmit}>
                  <Form.Group controlId="formName" className="mb-3">
                    <Form.Label>Họ tên</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Nhập họ tên"
                      name="name"
                      value={values.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      isInvalid={!!errors.name && touched.name}
                      className="form-control-lg"
                      style={{ borderRadius: '8px', padding: '12px' }}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.name}
                    </Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group controlId="formEmail" className="mb-3">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="Nhập email"
                      name="email"
                      value={values.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      isInvalid={!!errors.email && touched.email}
                      className="form-control-lg"
                      style={{ borderRadius: '8px', padding: '12px' }}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.email}
                    </Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group controlId="formPassword" className="mb-3">
                    <Form.Label>Mật khẩu</Form.Label>
                    <Form.Control
                      type="password"
                      placeholder="Nhập mật khẩu"
                      name="password"
                      value={values.password}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      isInvalid={!!errors.password && touched.password}
                      className="form-control-lg"
                      style={{ borderRadius: '8px', padding: '12px' }}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.password}
                    </Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group controlId="formRole" className="mb-3">
                    <Form.Label>Vai trò</Form.Label>
                    <Form.Control
                      as="select"
                      name="role"
                      value={values.role}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className="form-control-lg"
                      style={{ borderRadius: '8px', padding: '12px' }}
                    >
                      <option value="">Chọn vai trò</option>
                      {roles.map((role) => (
                        <option key={role} value={role}>
                          {displayLabel(role)}
                        </option>
                      ))}
                    </Form.Control>
                  </Form.Group>

                  <Form.Group controlId="formContactInformation" className="mb-3">
                    <Form.Label>Thông tin liên hệ</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Nhập số điện thoại"
                      name="contactInformation"
                      value={values.contactInformation}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      isInvalid={!!errors.contactInformation && touched.contactInformation}
                      className="form-control-lg"
                      style={{ borderRadius: '8px', padding: '12px' }}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.contactInformation}
                    </Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group controlId="formDepartment" className="mb-4">
                    <Form.Label>Khoa</Form.Label>
                    <Form.Control
                      as="select"
                      name="department"
                      value={values.department}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className="form-control-lg"
                      style={{ borderRadius: '8px', padding: '12px' }}
                    >
                      <option value="">Chọn khoa</option>
                      {departments.map((department) => (
                        <option key={department} value={department}>
                          {displayLabel(department)}
                        </option>
                      ))}
                    </Form.Control>
                    <Form.Control.Feedback type="invalid">
                      {errors.department}
                    </Form.Control.Feedback>
                  </Form.Group>

                  <Button 
                    variant="primary" 
                    type="submit" 
                    className="w-100 btn-lg" 
                    style={{
                      backgroundColor: '#08796e',
                      borderRadius: '8px',
                      padding: '14px',
                      fontSize: '18px',
                      border: 'none',
                    }}
                  >
                    Tạo nhân viên
                  </Button>
                </Form>
              )}
            </Formik>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default StaffManagementPage;
