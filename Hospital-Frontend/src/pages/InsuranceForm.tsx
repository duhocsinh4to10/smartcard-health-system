import React, { useState, useEffect } from 'react';
import { Form, Button, Container, Row, Col } from 'react-bootstrap';
import InsuranceService, { IInsurance } from '../services/InsuranceService';
import { formatDate } from '../utils/formatDate';  // Import the formatDate function
import '../assets/InsuranceForm.css'; // Ensure to import your custom CSS if needed

interface InsuranceFormProps {
  insurance?: IInsurance;  // Optional for editing
  onSuccess: () => void;   // Callback after success
}

const InsuranceForm: React.FC<InsuranceFormProps> = ({ insurance, onSuccess }) => {
  const [formData, setFormData] = useState<IInsurance>({
    insuranceId: '',
    policyNumber: '',
    provider: '',
    coverageAmount: 0,
    premium: 0,
    startDate: '',
    endDate: ''
  });

  const [validationErrors, setValidationErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (insurance) {
      setFormData({
        ...insurance,
        startDate: formatDate(insurance.startDate), // Ensure date is in YYYY-MM-DD format
        endDate: formatDate(insurance.endDate),     // Ensure date is in YYYY-MM-DD format
      });
    }
  }, [insurance]);

  const validateForm = () => {
    const errors: { [key: string]: string } = {};
    const { insuranceId, policyNumber, provider, coverageAmount, premium, startDate, endDate } = formData;

    if (!insuranceId) errors.insuranceId = 'Vui lòng nhập mã bảo hiểm.';
    if (!policyNumber) errors.policyNumber = 'Vui lòng nhập số hợp đồng.';
    if (!provider) errors.provider = 'Vui lòng nhập đơn vị bảo hiểm.';
    if (coverageAmount <= 0) errors.coverageAmount = 'Mức bảo hiểm phải lớn hơn 0.';
    if (premium <= 0) errors.premium = 'Phí bảo hiểm phải lớn hơn 0.';
    if (!startDate) errors.startDate = 'Vui lòng chọn ngày bắt đầu.';
    if (!endDate) errors.endDate = 'Vui lòng chọn ngày kết thúc.';
    if (new Date(startDate) >= new Date(endDate)) {
      errors.endDate = 'Ngày kết thúc phải sau ngày bắt đầu.';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0; // Returns true if no errors
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // Clear validation message for the changed field
    setValidationErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validateForm()) {
      try {
        if (insurance?.id) {
          await InsuranceService.update(insurance.id, formData);
        } else {
          await InsuranceService.create(formData);
        }
        onSuccess(); // Call the success callback after form submission
      } catch (error) {
        setValidationErrors({ submit: 'Không thể lưu hợp đồng. Vui lòng thử lại.' });
      }
    }
  };

  return (
    <Container className="insurance-form-container">
      {validationErrors.submit && <p role="alert">{validationErrors.submit}</p>}
      <h2 className="text-center">{insurance ? 'Cập nhật bảo hiểm' : 'Thêm bảo hiểm'}</h2>
      <Form onSubmit={handleSubmit}>
        <Row className="mb-3">
          <Col xs={12}>
            <Form.Group>
              <Form.Label>Mã bảo hiểm</Form.Label>
              <Form.Control
                type="text"
                name="insuranceId"
                value={formData.insuranceId}
                onChange={handleChange}
                required
                isInvalid={!!validationErrors.insuranceId}
              />
              <Form.Control.Feedback type="invalid">
                {validationErrors.insuranceId}
              </Form.Control.Feedback>
            </Form.Group>
          </Col>
        </Row>

        <Row className="mb-3">
          <Col xs={12}>
            <Form.Group>
              <Form.Label>Số hợp đồng</Form.Label>
              <Form.Control
                type="text"
                name="policyNumber"
                value={formData.policyNumber}
                onChange={handleChange}
                required
                isInvalid={!!validationErrors.policyNumber}
              />
              <Form.Control.Feedback type="invalid">
                {validationErrors.policyNumber}
              </Form.Control.Feedback>
            </Form.Group>
          </Col>
        </Row>

        <Row className="mb-3">
          <Col xs={12}>
            <Form.Group>
              <Form.Label>Đơn vị bảo hiểm</Form.Label>
              <Form.Control
                type="text"
                name="provider"
                value={formData.provider}
                onChange={handleChange}
                required
                isInvalid={!!validationErrors.provider}
              />
              <Form.Control.Feedback type="invalid">
                {validationErrors.provider}
              </Form.Control.Feedback>
            </Form.Group>
          </Col>
        </Row>

        <Row className="mb-3">
          <Col xs={12}>
            <Form.Group>
              <Form.Label>Mức bảo hiểm</Form.Label>
              <Form.Control
                type="number"
                name="coverageAmount"
                value={formData.coverageAmount}
                onChange={handleChange}
                required
                isInvalid={!!validationErrors.coverageAmount}
              />
              <Form.Control.Feedback type="invalid">
                {validationErrors.coverageAmount}
              </Form.Control.Feedback>
            </Form.Group>
          </Col>
        </Row>

        <Row className="mb-3">
          <Col xs={12}>
            <Form.Group>
              <Form.Label>Phí bảo hiểm</Form.Label>
              <Form.Control
                type="number"
                name="premium"
                value={formData.premium}
                onChange={handleChange}
                required
                isInvalid={!!validationErrors.premium}
              />
              <Form.Control.Feedback type="invalid">
                {validationErrors.premium}
              </Form.Control.Feedback>
            </Form.Group>
          </Col>
        </Row>

        <Row className="mb-3">
          <Col xs={12}>
            <Form.Group>
              <Form.Label>Ngày bắt đầu</Form.Label>
              <Form.Control
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                required
                isInvalid={!!validationErrors.startDate}
              />
              <Form.Control.Feedback type="invalid">
                {validationErrors.startDate}
              </Form.Control.Feedback>
            </Form.Group>
          </Col>
        </Row>

        <Row className="mb-3">
          <Col xs={12}>
            <Form.Group>
              <Form.Label>Ngày kết thúc</Form.Label>
              <Form.Control
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                required
                isInvalid={!!validationErrors.endDate}
              />
              <Form.Control.Feedback type="invalid">
                {validationErrors.endDate}
              </Form.Control.Feedback>
            </Form.Group>
          </Col>
        </Row>

        <Row>
          <Col xs={12}>
            <Button variant="primary" type="submit" className="w-100">
              {insurance ? 'Cập nhật bảo hiểm' : 'Thêm bảo hiểm'}
            </Button>
          </Col>
        </Row>
      </Form>
    </Container>
  );
};

export default InsuranceForm;
