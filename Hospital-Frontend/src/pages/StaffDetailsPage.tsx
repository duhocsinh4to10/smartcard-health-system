import { displayLabel } from '../services/display';
import { apiFetch } from '../services/api';
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Form, Button, Modal, Container, Row, Col } from 'react-bootstrap';
import { Formik } from 'formik';
import * as Yup from 'yup';

interface IStaff {
  name: string;
  email: string;
  role: string;
  contactInformation: string;
  department: string;
}

interface IStaffDetails {
  workExperience: string;
  about: string;
  degree: string;
  specialization: string;
}

const StaffDetailsPage: React.FC = () => {
  const { staffId } = useParams<{ staffId: string }>();

  const [staff, setStaff] = useState<IStaff>({
    name: '',
    email: '',
    role: '',
    contactInformation: '',
    department: '',
  });

  const [details, setDetails] = useState<IStaffDetails>({
    workExperience: '',
    about: '',
    degree: '',
    specialization: '',
  });

  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchStaff();
    fetchStaffDetails();
  }, [staffId]);

  const fetchStaff = async () => {
    try {
      const response = await apiFetch(`/api/v1/staff/${staffId}`);
      if (!response.ok) {
        throw new Error('Chưa tải được thông tin nhân viên.');
      }
      const data = await response.json();
      setStaff({
        name: data.name,
        email: data.email,
        role: data.role,
        contactInformation: data.contactInformation,
        department: data.department,
      });
    } catch (error) {
      console.error('Error fetching staff info:', error);
    }
  };

  const fetchStaffDetails = async () => {
    try {
      const response = await apiFetch(`/api/v1/staff-details/${staffId}`);
      if (!response.ok) {
        throw new Error('Chưa tải được hồ sơ nhân viên.');
      }
      const data = await response.json();
      setDetails({
        workExperience: data.workExperience || '',
        about: data.about || '',
        degree: data.degree || '',
        specialization: data.specialization || '',
      });
    } catch (error) {
      console.error('Error fetching staff details:', error);
    }
  };

  // Validation schema using Yup
  const validationSchema = Yup.object().shape({
    workExperience: Yup.number()
      .typeError('Số năm kinh nghiệm phải là một số.')
      .min(1, 'Kinh nghiệm phải từ 1 năm trở lên.')
      .max(50, 'Kinh nghiệm tối đa là 50 năm.')
      .required('Vui lòng nhập số năm kinh nghiệm.'),
    about: Yup.string().required('Vui lòng nhập phần giới thiệu.'),
    degree: Yup.string()
      .matches(/^[\p{L}\p{M}\s]+$/u, 'Vui lòng nhập tên bằng cấp bằng chữ.')
      .required('Vui lòng nhập bằng cấp.'),
    specialization: Yup.string()
      .matches(/^[\p{L}\p{M}\s]+$/u, 'Vui lòng nhập tên chuyên khoa bằng chữ.')
      .required('Vui lòng nhập chuyên khoa.'),
  });

  const handleSubmit = async (values: IStaffDetails) => {
    try {
      const response = await apiFetch(`/api/v1/staff-details/${staffId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error('Chưa cập nhật được hồ sơ nhân viên.');
      }

      const updatedDetails = await response.json();
      setDetails(updatedDetails);
      alert('Đã cập nhật hồ sơ nhân viên.');
      setShowModal(false);
    } catch (error) {
      console.error('Error updating staff details:', error);
    }
  };

  return (
    <Container className="mt-5">
      <Row>
        <Col md={6} className="mx-auto">
          <div className="shadow-lg p-4 rounded" style={styles.detailsContainer}>
            <h1 className="text-center mb-4" style={styles.heading}>Hồ sơ nhân viên</h1>
            <h3 style={styles.subheading}>Thông tin cơ bản</h3>
            <p><strong>Họ tên:</strong> {staff.name}</p>
            <p><strong>Email:</strong> {staff.email}</p>
            <p><strong>Vai trò:</strong> {displayLabel(staff.role)}</p>
            <p><strong>Thông tin liên hệ:</strong> {staff.contactInformation}</p>
            <p><strong>Khoa:</strong> {displayLabel(staff.department)}</p>

            <h3 style={styles.subheading}>Thông tin bổ sung</h3>
            <p><strong>Kinh nghiệm:</strong> {details.workExperience} năm</p>
            <p><strong>Giới thiệu:</strong> {details.about}</p>
            <p><strong>Bằng cấp:</strong> {details.degree}</p>
            <p><strong>Chuyên khoa:</strong> {displayLabel(details.specialization)}</p>

            <Button variant="info" className="mt-3 w-100" onClick={() => setShowModal(true)} style={styles.editButton}>
              Chỉnh sửa hồ sơ
            </Button>
          </div>
        </Col>
      </Row>

      {/* Edit Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton closeLabel="Đóng">
          <Modal.Title>Cập nhật hồ sơ nhân viên</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Formik
            initialValues={details}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
            enableReinitialize
          >
            {({ values, errors, touched, handleChange, handleSubmit }) => (
              <Form onSubmit={handleSubmit}>
                <Form.Group controlId="formWorkExperience">
                  <Form.Label>Kinh nghiệm</Form.Label>
                  <Form.Control
                    type="text"
                    name="workExperience"
                    placeholder="Nhập số năm kinh nghiệm"
                    value={values.workExperience}
                    onChange={handleChange}
                    isInvalid={touched.workExperience && !!errors.workExperience}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.workExperience}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group controlId="formAbout">
                  <Form.Label>Giới thiệu</Form.Label>
                  <Form.Control
                    type="text"
                    name="about"
                    placeholder="Nhập phần giới thiệu"
                    value={values.about}
                    onChange={handleChange}
                    isInvalid={touched.about && !!errors.about}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.about}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group controlId="formDegree">
                  <Form.Label>Bằng cấp</Form.Label>
                  <Form.Control
                    type="text"
                    name="degree"
                    placeholder="Nhập bằng cấp"
                    value={values.degree}
                    onChange={handleChange}
                    isInvalid={touched.degree && !!errors.degree}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.degree}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group controlId="formSpecialization">
                  <Form.Label>Chuyên khoa</Form.Label>
                  <Form.Control
                    type="text"
                    name="specialization"
                    placeholder="Nhập chuyên khoa"
                    value={values.specialization}
                    onChange={handleChange}
                    isInvalid={touched.specialization && !!errors.specialization}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.specialization}
                  </Form.Control.Feedback>
                </Form.Group>

                <Button variant="primary" type="submit" className="mt-3 w-100">
                  Lưu thay đổi
                </Button>
              </Form>
            )}
          </Formik>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Đóng
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

// Inline CSS for additional styling
const styles = {
  detailsContainer: {
    backgroundColor: '#f8f9fa',
    borderRadius: '10px',
    padding: '20px',
    boxShadow: '0px 4px 15px rgba(0, 123, 255, 0.2)',
  },
  heading: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    color: '#08796e',
  },
  subheading: {
    fontSize: '1.25rem',
    color: '#343a40',
    marginTop: '20px',
    marginBottom: '10px',
  },
  editButton: {
    backgroundColor: '#17a2b8',
    border: 'none',
    fontSize: '1rem',
  },
};

export default StaffDetailsPage;
