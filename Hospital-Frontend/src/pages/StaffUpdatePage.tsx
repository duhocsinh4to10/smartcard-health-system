import { displayLabel } from '../services/display';
import { apiFetch } from '../services/api';
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Form, Button, Container, Row, Col } from 'react-bootstrap';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const phoneNumberRegex = /^\+?\d{9,15}$/;

// Validation schema using Yup
const validationSchema = Yup.object().shape({
  name: Yup.string()
    .matches(/^[\p{L}\p{M}\s]+$/u, 'Họ tên chỉ gồm chữ cái và khoảng trắng.')
    .required('Vui lòng nhập họ tên.'),
  email: Yup.string()
    .email('Địa chỉ email chưa hợp lệ.')
    .required('Vui lòng nhập email.'),
  contactInformation: Yup.string()
    .matches(phoneNumberRegex, 'Vui lòng nhập số điện thoại hợp lệ.')
    .required('Vui lòng nhập số điện thoại.'),
  department: Yup.string()
    .required('Vui lòng chọn khoa.'),
  role: Yup.string().required('Vui lòng chọn vai trò.'),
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

// Role options
const roles = ['DOCTOR', 'NURSE', 'ADMIN'];

const StaffUpdatePage: React.FC = () => {
  const { id } = useParams<{ id: string }>(); // Get staff ID from URL params
  const navigate = useNavigate();

  // State for staff details
  const [initialValues, setInitialValues] = useState({
    name: '',
    email: '',
    role: '',
    contactInformation: '',
    department: '',
  });

  // Fetch staff details by ID
  useEffect(() => {
    const fetchStaffDetails = async () => {
      try {
        const response = await apiFetch(`/api/v1/staff/${id}`);
        if (!response.ok) {
          throw new Error('Chưa tải được hồ sơ nhân viên.');
        }
        const data = await response.json();
        setInitialValues({
          name: data.name,
          email: data.email,
          role: data.role,
          contactInformation: data.contactInformation,
          department: data.department, // Set the department from fetched data
        });
      } catch (error) {
        console.error('Error fetching staff details:', error);
      }
    };

    fetchStaffDetails();
  }, [id]);

  // Handle form submission to update staff
  const handleUpdateStaff = async (values: typeof initialValues) => {
    try {
      const response = await apiFetch(`/api/v1/staff/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error('Chưa cập nhật được nhân viên.');
      }

      toast.success('Đã cập nhật nhân viên.', {
        position: 'top-right',
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });

      setTimeout(() => {
        navigate('/staff-list'); // Redirect to staff list after update
      }, 3000);

    } catch (error) {
      console.error('Error updating staff:', error);
      toast.error('Chưa cập nhật được nhân viên. Vui lòng thử lại.', {
        position: 'top-right',
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
    }
  };

  return (
    <Container fluid className="d-flex justify-content-center align-items-center" style={{ backgroundColor: '#f5f9f6', minHeight: '100vh' }}>
      <ToastContainer /> {/* Include Toast Container for displaying toasts */}
      <Row className="justify-content-center w-100">
        <Col xs={12} md={8} lg={6}>
          <div className="p-4 p-md-5 shadow-lg" style={{ backgroundColor: '#ffffff', borderRadius: '15px', maxWidth: '100%', width: '100%' }}>
            <h2 className="text-center mb-4" style={{ color: '#08796e' }}>Cập nhật nhân viên</h2>

            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleUpdateStaff}
              enableReinitialize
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
                    <Form.Control.Feedback type="invalid">
                      {errors.role}
                    </Form.Control.Feedback>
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
                    Cập nhật nhân viên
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

export default StaffUpdatePage;
