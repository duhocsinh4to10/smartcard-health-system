import { displayLabel } from '../services/display';
import { useList } from '../services/useList';
import { ListStatus } from '../components/ListStatus';
import { apiFetch } from '../services/api';
import React, { useState } from 'react';
import { Table, Button, Container, Row, Col, FormControl, Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

interface IStaff {
  id: string;
  name: string;
  email: string;
  role: string;
  contactInformation: string;
  department: string;
}

const StaffListPage: React.FC = () => {
  const list = useList<IStaff>('/api/v1/staff');
  const [searchQuery, setSearchQuery] = useState('');
  const [notice, setNotice] = useState('');
  const navigate = useNavigate();
  const filteredStaff = list.rows.filter(person => person.role !== 'PATIENT' &&
    [person.name, person.email, displayLabel(person.department)].join(' ').toLowerCase().includes(searchQuery.toLowerCase()));

  // Handle delete staff
  const handleDelete = async (id: string) => {
    const confirmed = window.confirm('Xóa nhân viên này?');
    if (!confirmed) return;

    try {
      const response = await apiFetch(`/api/v1/staff/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Chưa xóa được nhân viên.');
      }

      // Remove deleted staff from the list
      list.retry();
      setNotice('Đã xóa nhân viên.');
    } catch (error) {
      setNotice('Chưa thể xóa nhân viên. Vui lòng kiểm tra các lịch hẹn liên quan.');
    }
  };

  // Handle view details
  const handleViewDetails = (id: string) => {
    navigate(`/staff-details/${id}`); // Navigate to the staff details page with the staff ID
  };

  // Handle schedule view
  const handleViewSchedule = (id: string) => {
    navigate(`/work-schedule/${id}`); // Navigate to the staff schedule page with the staff ID
  };

  // Handle add new staff
  const handleAddNewStaff = () => {
    navigate('/staff-form'); // Navigate to add staff form
  };

  // Generate PDF
  const generatePDF = async () => {
    const rows = filteredStaff.map((staff, index) => [
      index + 1,
      staff.name,
      staff.email,
      displayLabel(staff.role),
      staff.contactInformation,
      displayLabel(staff.department),
    ]);

    try {
      const { exportDirectory } = await import('../services/directoryPdf');
      await exportDirectory('Danh sách nhân viên', 'danh-sach-nhan-vien.pdf', ['STT', 'Họ tên', 'Email', 'Vai trò', 'Liên hệ', 'Khoa'], rows);
    } catch {
      window.alert('Chưa tạo được PDF. Vui lòng thử lại.');
    }
  };

  return (
    <Container fluid className="pt-4">
      <Row className="justify-content-center mb-4">
        <Col xs={12} className="text-center">
          <h1 className="mb-4" style={styles.heading}>Nhân viên</h1>
          <Button
            variant="primary"
            onClick={handleAddNewStaff}
            className="mb-4 btn-lg"
            style={styles.addButton}
          >
            Thêm nhân viên
          </Button>
        </Col>
      </Row>

      <Row className="justify-content-center mb-4">
        <Col xs={12} md={8} lg={6}>
          <Form>
            <FormControl
              type="text"
              placeholder="Tìm theo tên"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={styles.searchInput}
            />
          </Form>
        </Col>
        <Col xs={12} className="text-center">
          <Button
            variant="success"
            onClick={generatePDF}
            className="mb-4 btn-lg"
            style={styles.pdfButton}
          >
            Xuất PDF
          </Button>
        </Col>
      </Row>

      <Row className="justify-content-center">
        <Col xs={12} md={10} lg={8}>
          <div className="table-responsive-md shadow-lg p-3 mb-5 bg-white rounded">
            {notice && <p role="status">{notice}</p>}
            <ListStatus {...list} rows={filteredStaff} empty="Không tìm thấy nhân viên." />
            {!!filteredStaff.length && <Table striped bordered hover responsive="md" className="table-hover text-center directory-table">
              <thead className="table-primary text-white">
                <tr>
                  <th>Họ tên</th>
                  <th>Email</th>
                  <th>Vai trò</th>
                  <th>Liên hệ</th>
                  <th>Khoa</th>
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {filteredStaff.length > 0 ? (
                  filteredStaff.map((staff) => (
                    <tr key={staff.id} className="bg-gray-100 hover:bg-gray-200 transition duration-200 ease-in-out">
                      <td data-label="Họ tên" className="py-2">{staff.name}</td>
                      <td data-label="Email" className="py-2">{staff.email}</td>
                      <td data-label="Vai trò" className="py-2">{displayLabel(staff.role)}</td>
                      <td data-label="Liên hệ" className="py-2">{staff.contactInformation}</td>
                      <td data-label="Khoa" className="py-2">{displayLabel(staff.department)}</td>
                      <td className="py-2">
                        <Button
                          variant="info"
                          className="me-2 mb-2 bg-blue-500 hover:bg-blue-600 text-white"
                          onClick={() => handleViewDetails(staff.id)}
                          style={styles.actionButton}
                        >
                          Xem
                        </Button>
                        <Button
                          variant="warning"
                          className="me-2 mb-2 bg-yellow-500 hover:bg-yellow-600 text-white"
                          onClick={() => navigate(`/staff-update/${staff.id}`)}
                          style={styles.actionButton}
                        >
                          Cập nhật
                        </Button>
                        <Button
                          variant="info"
                          className="me-2 mb-2 bg-green-500 hover:bg-green-600 text-white"
                          onClick={() => handleViewSchedule(staff.id)}
                          style={styles.actionButton}
                        >
                          Lịch làm việc
                        </Button>
                        <Button
                          variant="danger"
                          className="mb-2 bg-red-500 hover:bg-red-600 text-white"
                          onClick={() => handleDelete(staff.id)}
                          style={styles.actionButton}
                        >
                          Xóa
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="text-center">
                      Không tìm thấy nhân viên.
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>}
          </div>
        </Col>
      </Row>
    </Container>
  );
};

// Inline CSS for additional styling
const styles = {
  heading: {
    color: '#08796e',
    fontSize: '2.5rem',
    fontWeight: 'bold',
  },
  addButton: {
    borderRadius: '8px',
    padding: '10px 20px',
    backgroundColor: '#08796e',
    color: '#fff',
    border: 'none',
    transition: 'background-color 0.3s',
  },
  searchInput: {
    marginBottom: '20px',
    width: '100%',
  },
  pdfButton: {
    borderRadius: '8px',
    padding: '10px 20px',
    backgroundColor: '#28a745',
    color: '#fff',
    border: 'none',
    transition: 'background-color 0.3s',
  },
  actionButton: {
    borderRadius: '8px',
    padding: '5px 10px',
  },
};

export default StaffListPage;
