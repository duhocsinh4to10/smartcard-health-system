import { useList } from '../services/useList';
import { ListStatus } from '../components/ListStatus';

import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

// Register Chart.js components
ChartJS.register(ArcElement, Tooltip, Legend);

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const list = useList<{role: string}>('/api/v1/staff');
  const labels: Record<string,string> = { ADMIN: 'Quản trị viên', DOCTOR: 'Bác sĩ', NURSE: 'Điều dưỡng', PATIENT: 'Bệnh nhân' };
  const roleData = list.rows.reduce<Record<string, number>>((counts, staff) => {
    const role = labels[staff.role] || staff.role;
    counts[role] = (counts[role] || 0) + 1;
    return counts;
  }, {});
  // Prepare chart data
  const chartData = {
    labels: Object.keys(roleData),
    datasets: [
      {
        label: 'Vai trò',
        data: Object.values(roleData),
        backgroundColor: ['#08796e', '#28a745', '#ffc107', '#17a2b8', '#6f42c1'],
        hoverBackgroundColor: ['#075c55', '#218838', '#e0a800', '#138496', '#5a1ea3'],
      },
    ],
  };

  return (
    <Container fluid className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-bold text-gray-800 mb-8">Tổng quan quản trị</h2>

      {/* Admin-specific quick access links */}
      <Row className="gap-y-6 mb-5">
        <Col md={6} sm={12}>
          <Card className="shadow-lg border-0 hover:shadow-xl transition-shadow duration-300">
            <Card.Body className="p-6">
              <Card.Title className="text-xl font-semibold text-blue-600 mb-4">Quản lý nhân viên</Card.Title>
              <Card.Text className="text-gray-600">
                Tra cứu hồ sơ và lịch làm việc của nhân viên.
              </Card.Text>
              <Button 
                variant="primary" 
                className="w-full mt-4 py-2"
                onClick={() => navigate('/staff-list')}
              >
                Xem nhân viên
              </Button>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} sm={12}>
          <Card className="shadow-lg border-0 hover:shadow-xl transition-shadow duration-300">
            <Card.Body className="p-6">
              <Card.Title className="text-xl font-semibold text-teal-600 mb-4">Quản lý bệnh nhân</Card.Title>
              <Card.Text className="text-gray-600">
                Tra cứu bệnh nhân và xem lịch sử khám.
              </Card.Text>
              <Button 
                variant="info" 
                className="w-full mt-4 py-2"
                onClick={() => navigate('/admin-patients')}
              >
                Xem bệnh nhân
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Chart section for staff roles */}
      <Row className="mt-5">
        <Col md={6} className="mx-auto">
          <Card className="shadow-lg">
            <Card.Body>
              <h4 className="text-center text-primary mb-4">Số tài khoản theo vai trò</h4>
              <div className="chart-container" style={{ height: '300px', width: '100%' }}>
                <ListStatus {...list} empty="Chưa có tài khoản." />
                {!!list.rows.length && <Pie data={chartData} />}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AdminDashboard;
