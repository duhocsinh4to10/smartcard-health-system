import { displayTime } from '../services/display';
import { apiFetch } from '../services/api';
import React, { useState, useEffect } from 'react';
import { Form, Button, Container, Row, Col, Alert } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import { Formik, Field, Form as FormikForm, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

interface AppointmentFormState {
  date: string;
  time: string;
  reason: string;
  patientName: string;
  staffId: string;
}

interface TimeSlot {
  time: string;
  available: boolean;
}

const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const validationSchema = Yup.object().shape({
  reason: Yup.string().required('Vui lòng nhập lý do khám.'),
  patientName: Yup.string()
    .matches(/^[\p{L}\p{M}\s]+$/u, 'Họ tên chỉ gồm chữ cái và khoảng trắng.')
    .required('Vui lòng nhập tên bệnh nhân.'),
});

const BookAppointmentPage: React.FC = () => {
  const { staffId } = useParams<{ staffId: string }>();
  const navigate = useNavigate();

  const [schedule, setSchedule] = useState<any>(null); // Store staff's schedule
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true); // Loading state for fetching schedule
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null); // Track selected time slot
  const [selectedDaySlots, setSelectedDaySlots] = useState<TimeSlot[] | null>(null); // Corrected to an array of objects

  useEffect(() => {
    if (!staffId) {
      setLoading(false);
      setMessage('Thiếu thông tin bác sĩ.');
      return;
    }

    // Fetch the doctor's schedule
    const fetchSchedule = async () => {
      try {
        const response = await apiFetch(`/api/v1/staff/${staffId}`);
        if (!response.ok) throw new Error('Chưa tải được lịch làm việc.');
        const data = await response.json();
        
        if (data && typeof data.schedule === 'object') {
          setSchedule(data.schedule);
        } else {
          setMessage('Bác sĩ chưa có lịch làm việc.');
        }
        
        setLoading(false);
      } catch (error) {
        console.error('Error fetching available schedule:', error);
        setMessage('Không tải được lịch khám.');
        setLoading(false);
      }
    };

    fetchSchedule();
  }, [staffId]);

  const handleSlotSelect = (time: string) => {
    setSelectedSlot(time); // Allow only one slot to be selected
  };

  const handleFormSubmit = async (values: AppointmentFormState) => {
    if (!selectedSlot) {
      setMessage('Vui lòng chọn khung giờ.');
      return;
    }

    try {
      const response = await apiFetch('/api/v1/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...values, date: new Date(values.date).toISOString(), time: selectedSlot }),
      });

      if (response.ok) {
        setMessage('Đã đặt lịch khám.');
        // Show toast notification on success
        toast.success('Đã đặt lịch khám.');
        navigate('/choose-payment'); // Delay for toast
      } else {
        const errorData = await response.json();
        setMessage(`Chưa đặt được lịch. ${errorData.message || ''}`);
        // Show error toast
        toast.error(`Chưa đặt được lịch. ${errorData.message || ''}`);
      }
    } catch (error) {
      setMessage('Chưa đặt được lịch. Vui lòng thử lại.');
      // Show error toast
      toast.error('Chưa đặt được lịch. Vui lòng thử lại.');
    }
  };

  // Show loading state while fetching schedule
  if (loading) {
    return (
      <Container className="mt-5">
        <Alert variant="info">Đang tải lịch khám…</Alert>
      </Container>
    );
  }

  // Show error message if schedule fails to load
  if (!schedule || Object.keys(schedule).length === 0) {
    return (
      <Container className="mt-5">
        <Alert variant="warning">{message || 'Chưa có khung giờ khám.'}</Alert><Button onClick={() => window.location.reload()}>Thử lại</Button>
      </Container>
    );
  }

  return (
    <Container className="mt-5 p-4" style={{ maxWidth: '800px', boxShadow: '0px 0px 20px rgba(0,0,0,0.1)', borderRadius: '10px' }}>
      <ToastContainer />
      <h2 className="mb-4 text-center" style={{ color: '#08796e', fontWeight: 'bold' }}>Đặt lịch khám</h2>
      {message && <Alert variant={message.startsWith('Đã') ? 'success' : 'danger'}>{message}</Alert>}

      <Formik
        initialValues={{
          date: '',
          time: '',
          reason: '',
          patientName: '',
          staffId: staffId || '',
        }}
        validationSchema={validationSchema}
        onSubmit={handleFormSubmit}
      >
        {({ values, handleChange, isSubmitting }) => (
          <FormikForm>
            <Form.Group as={Row} className="mb-4" controlId="formDate">
              <Form.Label column sm={3} className="text-end">Ngày:</Form.Label>
              <Col sm={9}>
                <Field
                  as={Form.Control}
                  type="date"
                  name="date"
                  value={values.date}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    handleChange(e);
                    setSelectedSlot(null);
                    const selectedDate = new Date(e.target.value + "T12:00:00");
                    const dayOfWeek = daysOfWeek[selectedDate.getDay()];
                    if (schedule && schedule[dayOfWeek]) {
                      setSelectedDaySlots(schedule[dayOfWeek].filter((slot: TimeSlot) => slot.available));
                    } else {
                      setSelectedDaySlots(null);
                    }
                  }}
                  required
                  className="shadow-sm"
                />
              </Col>
            </Form.Group>

            {selectedDaySlots && (
              <Form.Group as={Row} className="mb-4" controlId="formTime">
                <Form.Label column sm={3} className="text-end">Khung giờ còn trống:</Form.Label>
                <Col sm={9}>
                  {selectedDaySlots.map((slot: TimeSlot) => (
                    <Button
                      key={slot.time}
                      variant={selectedSlot === slot.time ? 'success' : 'outline-primary'}
                      onClick={() => handleSlotSelect(slot.time)}
                      className="m-2 shadow-sm"
                      style={{ minWidth: '100px' }}
                    >
                      {displayTime(slot.time)}
                    </Button>
                  ))}
                </Col>
              </Form.Group>
            )}

            {!selectedDaySlots?.length && values.date && (
              <Alert variant="warning">Ngày này chưa có khung giờ trống.</Alert>
            )}

            <Form.Group as={Row} className="mb-4" controlId="formReason">
              <Form.Label column sm={3} className="text-end">Lý do khám:</Form.Label>
              <Col sm={9}>
                <Field
                  as={Form.Control}
                  type="text"
                  name="reason"
                  placeholder="Nhập lý do khám"
                  required
                  className="shadow-sm"
                />
                <ErrorMessage name="reason" component="div" className="text-danger" />
              </Col>
            </Form.Group>

            <Form.Group as={Row} className="mb-4" controlId="formPatientName">
              <Form.Label column sm={3} className="text-end">Họ tên bệnh nhân:</Form.Label>
              <Col sm={9}>
                <Field
                  as={Form.Control}
                  type="text"
                  name="patientName"
                  placeholder="Nhập họ tên"
                  required
                  className="shadow-sm"
                />
                <ErrorMessage name="patientName" component="div" className="text-danger" />
              </Col>
            </Form.Group>

            <Row className="text-center">
              <Col>
                <Button
                  variant="primary"
                  type="submit"
                  disabled={!selectedSlot || isSubmitting}
                  className="shadow-sm"
                  style={{ borderRadius: '30px', padding: '10px 20px' }}
                >
                  Đặt lịch khám
                </Button>
              </Col>
            </Row>
          </FormikForm>
        )}
      </Formik>
    </Container>
  );
};

export default BookAppointmentPage;
