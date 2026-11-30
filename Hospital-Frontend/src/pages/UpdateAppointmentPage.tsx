import { apiFetch } from '../services/api';
import React, { useState, useEffect } from 'react';
import { Form, Button, Container, Row, Col, Alert } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';

interface AppointmentFormState {
  date: string;
  time: string;
  reason: string;
  patientName: string;
  staffId: string;
}

const UpdateAppointmentPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [appointmentData, setAppointmentData] = useState<AppointmentFormState>({
    date: '',
    time: '',
    reason: '',
    patientName: '',
    staffId: '',
  });
  const [validated, setValidated] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      fetchAppointment();
    }
  }, [id]);

  const fetchAppointment = async () => {
    try {
      const response = await apiFetch(`/api/v1/appointments/${id}`);
      if (response.ok) {
        const data = await response.json();
        setAppointmentData({
          date: data.date.split('T')[0],
          time: data.time,
          reason: data.reason,
          patientName: data.patientName,
          staffId: data.staffId,
        });
      } else {
        setMessage('Chưa tải được lịch hẹn.');
      }
    } catch (error) {
      setMessage('Không tải được lịch hẹn.');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setAppointmentData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!form.checkValidity()) {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    if (!appointmentData.date || !appointmentData.time || !appointmentData.reason || !appointmentData.patientName) {
      setMessage('Vui lòng điền đủ thông tin.');
      return;
    }

    const namePattern = /^[\p{L}\p{M}\s]+$/u;
    if (!namePattern.test(appointmentData.patientName)) {
      setMessage('Họ tên chỉ gồm chữ cái và khoảng trắng.');
      return;
    }

    try {
      const response = await apiFetch(`/api/v1/appointments/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...appointmentData, date: new Date(appointmentData.date).toISOString() }),
      });

      if (response.ok) {
        setMessage('Đã cập nhật lịch hẹn.');
        navigate('/appointments');
      } else {
        const errorData = await response.json();
        setMessage(errorData.message || 'Chưa cập nhật được lịch hẹn.');
      }
    } catch (error) {
      setMessage('Chưa cập nhật được lịch hẹn. Vui lòng thử lại.');
    }
    setValidated(true);
  };

  return (
    <Container
      style={{
        marginTop: '30px',
        backgroundColor: '#eff7f3',
        padding: '25px',
        borderRadius: '10px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        backgroundImage: 'linear-gradient(135deg, #e6f3eb 0%, #fefefe 100%)',
      }}
    >
      <h2 style={{ color: '#075c55', marginBottom: '20px', fontWeight: 'bold', textAlign: 'center' }}>
        Cập nhật lịch hẹn
      </h2>
      {message && <Alert variant={message.startsWith('Đã') ? 'success' : 'danger'}>{message}</Alert>}
      <Form noValidate validated={validated} onSubmit={handleSubmit}>
        <Form.Group as={Row} className="mb-3" controlId="formDate">
          <Form.Label column sm={2} style={{ fontWeight: 'bold' }}>Ngày:</Form.Label>
          <Col sm={10}>
            <Form.Control
              type="date"
              name="date"
              value={appointmentData.date}
              onChange={handleInputChange}
              required
              style={{ borderRadius: '6px', padding: '10px', borderColor: '#ccc' }}
            />
            <Form.Control.Feedback type="invalid">Vui lòng chọn ngày hợp lệ.</Form.Control.Feedback>
          </Col>
        </Form.Group>

        <Form.Group as={Row} className="mb-3" controlId="formTime">
          <Form.Label column sm={2} style={{ fontWeight: 'bold' }}>Giờ:</Form.Label>
          <Col sm={10}>
            <Form.Control
              type="text"
              name="time"
              value={appointmentData.time}
              onChange={handleInputChange}
              required
              style={{ borderRadius: '6px', padding: '10px', borderColor: '#ccc' }}
            />
            <Form.Control.Feedback type="invalid">Vui lòng chọn giờ khám.</Form.Control.Feedback>
          </Col>
        </Form.Group>

        <Form.Group as={Row} className="mb-3" controlId="formReason">
          <Form.Label column sm={2} style={{ fontWeight: 'bold' }}>Lý do khám:</Form.Label>
          <Col sm={10}>
            <Form.Control
              type="text"
              name="reason"
              value={appointmentData.reason}
              onChange={handleInputChange}
              required
              style={{ borderRadius: '6px', padding: '10px', borderColor: '#ccc' }}
            />
            <Form.Control.Feedback type="invalid">Vui lòng nhập lý do khám.</Form.Control.Feedback>
          </Col>
        </Form.Group>

        <Form.Group as={Row} className="mb-3" controlId="formPatientName">
          <Form.Label column sm={2} style={{ fontWeight: 'bold' }}>Họ tên bệnh nhân:</Form.Label>
          <Col sm={10}>
            <Form.Control
              type="text"
              name="patientName"
              value={appointmentData.patientName}
              onChange={handleInputChange}
              required

              style={{ borderRadius: '6px', padding: '10px', borderColor: '#ccc' }}
            />
            <Form.Control.Feedback type="invalid">Họ tên chỉ gồm chữ cái và khoảng trắng.</Form.Control.Feedback>
          </Col>
        </Form.Group>

        <Button
          variant="primary"
          type="submit"
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '8px',
            backgroundColor: '#075c55',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
            fontSize: '18px',
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#125b54'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#075c55'}
        >
          Cập nhật lịch hẹn
        </Button>
      </Form>
    </Container>
  );
};

export default UpdateAppointmentPage;