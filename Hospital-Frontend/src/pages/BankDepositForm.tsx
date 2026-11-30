import { apiFetch } from '../services/api';
import React, { useState } from 'react';
import { Form, Button, Container, Row, Col } from 'react-bootstrap';
import { Formik, Field, Form as FormikForm } from 'formik';
import * as Yup from 'yup';
import { toast, ToastContainer } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import 'react-toastify/dist/ReactToastify.css';
import '../assets/PaymentForm.css'; // Ensure this CSS file is included for custom styles

// Validation schema using Yup
const validationSchema = Yup.object().shape({
  amount: Yup.number()
    .typeError('Số tiền phải là một số.')
    .positive('Số tiền phải lớn hơn 0.')
    .required('Vui lòng nhập số tiền.'),
  reference: Yup.string()
    .required('Vui lòng nhập mã giao dịch.'),
  depositProof: Yup.mixed()
    .required('Vui lòng tải biên lai dạng PDF.')
    .test('fileFormat', 'Biên lai phải là tệp PDF.', (value) => {
      return value instanceof File && value.type === 'application/pdf';
    }),
});

const BankDepositForm: React.FC = () => {
  const [depositInfo] = useState({
    accountNumber: '123456789',
    bankName: 'Ngân hàng minh họa',
    amount: '',
    reference: '',
    depositProof: null as File | null,
  });
  const navigate = useNavigate(); // To handle navigation after successful submission

  const handleSubmit = async (values: any) => {
    const formData = new FormData();
    formData.append('amount', values.amount);
    formData.append('reference', values.reference);
    formData.append('depositProof', values.depositProof);

    try {
      const response = await apiFetch('/api/v1/submit-bank-deposit/submit-bank-deposit', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Chưa gửi được biên lai.');
      }

      // Show success toast notification
      toast.success('Đã gửi biên lai chuyển khoản.', {
        position: 'top-right',
        autoClose: 3000, // Auto close after 3 seconds
      });

      // Redirect to patient-dashboard after successful submission
      setTimeout(() => {
        navigate('/patient-dashboard');
      }, 3000); // Wait for the toast to disappear before navigating
    } catch (error) {
      toast.error('Chưa gửi được biên lai. Vui lòng thử lại.', {
        position: 'top-right',
        autoClose: 5000,
      });
    }
  };

  return (
    <Container className="payment-form-container">
      <ToastContainer /> {/* Include Toast Container for displaying toasts */}
      <h2>Thanh toán bằng chuyển khoản</h2>
      <p>Ngân hàng: {depositInfo.bankName}</p>
      <p>Số tài khoản: {depositInfo.accountNumber}</p>

      <Formik
        initialValues={depositInfo}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ setFieldValue, errors, touched }) => (
          <FormikForm>
            <Row className="mb-3">
              <Col xs={12}>
                <Form.Group>
                  <Form.Label>Số tiền</Form.Label>
                  <Field
                    type="number"
                    name="amount"
                    className={`form-control ${touched.amount && errors.amount ? 'is-invalid' : ''}`}
                    placeholder="Nhập số tiền"
                  />
                  {touched.amount && errors.amount && (
                    <div className="invalid-feedback">{errors.amount}</div>
                  )}
                </Form.Group>
              </Col>
            </Row>
            <Row className="mb-3">
              <Col xs={12}>
                <Form.Group>
                  <Form.Label>Mã giao dịch</Form.Label>
                  <Field
                    type="text"
                    name="reference"
                    className={`form-control ${touched.reference && errors.reference ? 'is-invalid' : ''}`}
                    placeholder="Nhập mã giao dịch"
                  />
                  {touched.reference && errors.reference && (
                    <div className="invalid-feedback">{errors.reference}</div>
                  )}
                </Form.Group>
              </Col>
            </Row>
            <Row className="mb-3">
              <Col xs={12}>
                <Form.Group>
                  <Form.Label>Tải lên biên lai (PDF)</Form.Label>
                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={(e) => {
                      if (e.target.files) {
                        setFieldValue('depositProof', e.target.files[0]);
                      }
                    }}
                    className={`form-control ${touched.depositProof && errors.depositProof ? 'is-invalid' : ''}`}
                  />
                  {touched.depositProof && errors.depositProof && (
                    <div className="invalid-feedback">{errors.depositProof}</div>
                  )}
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col xs={12}>
                <Button variant="primary" type="submit" className="w-100">
                  Gửi biên lai
                </Button>
              </Col>
            </Row>
          </FormikForm>
        )}
      </Formik>
    </Container>
  );
};

export default BankDepositForm;
