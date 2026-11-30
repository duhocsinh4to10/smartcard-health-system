import { useList } from '../services/useList';
import { ListStatus } from '../components/ListStatus';

import React, { useState, CSSProperties } from "react";
import { Table, Button, Form } from "react-bootstrap";

interface IPatient {
  id: string;
  name: string;
  email: string;
}

const AdminPatientPage: React.FC = () => {
  const list = useList<IPatient>('/api/v1/staff?role=PATIENT');
  const [searchQuery, setSearchQuery] = useState('');
  const filteredPatients = list.rows.filter(person => [person.name, person.email].join(' ').toLowerCase().includes(searchQuery.toLowerCase()));

  const generatePDF = async () => {
    const rows = filteredPatients.map((patient, index) => [
      index + 1,
      patient.name,
      patient.email,
    ]);

    try {
      const { exportDirectory } = await import('../services/directoryPdf');
      await exportDirectory('Danh sách bệnh nhân', 'danh-sach-benh-nhan.pdf', ['STT', 'Họ tên', 'Email'], rows);
    } catch {
      window.alert('Chưa tạo được PDF. Vui lòng thử lại.');
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Danh sách bệnh nhân</h1>

      <Form.Control
        type="text"
        placeholder="Tìm theo tên"
        value={searchQuery}
        onChange={e => setSearchQuery(e.target.value)}
        style={styles.searchInput}
      />

      <div className="table-responsive">
        <ListStatus {...list} rows={filteredPatients} empty="Không tìm thấy bệnh nhân." />
        {!!filteredPatients.length && <Table className="directory-table" striped bordered hover style={styles.table}>
          <thead style={styles.tableHeader}>
            <tr>
              <th style={styles.tableCell}>Họ tên</th>
              <th style={styles.tableCell}>Email</th>
            </tr>
          </thead>
          <tbody>
            {filteredPatients.length > 0 ? (
              filteredPatients.map((patient) => (
                <tr key={patient.id}>
                  <td data-label="Họ tên" style={styles.tableCell}>{patient.name}</td>
                  <td data-label="Email" style={styles.tableCell}>{patient.email}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={2} style={styles.noData}>
                  Không tìm thấy bệnh nhân.
                </td>
              </tr>
            )}
          </tbody>
        </Table>}
      </div>

      <Button variant="primary" onClick={generatePDF} style={styles.pdfButton}>
        Xuất PDF
      </Button>
    </div>
  );
};

const styles: { [key: string]: CSSProperties } = {
  container: {
    padding: "30px",
    marginTop: "60px",
    marginBottom: "60px",
    backgroundColor: "#f8f9fa",
    borderRadius: "10px",
    boxShadow: "0 4px 15px rgba(69, 145, 180, 0.9)",
    maxWidth: "1300px",
    margin: "auto",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#343a40",
    fontFamily: "Arial, sans-serif",
  },
  searchInput: {
    marginBottom: "20px",
    width: "50%",
    margin: "0 auto",
    display: "block",
  },
  table: {
    margin: "20px 0",
    borderCollapse: "collapse",
  },
  tableHeader: {
    fontSize: "10px",
    backgroundColor: "#08796e",
    color: "#ffffff",
    fontWeight: "20px solid",
  },
  tableCell: {
    padding: "12px 15px",
    border: "1px solid #dee2e6",
    textAlign: "left",
    fontWeight: "bold",
  },
  noData: {
    textAlign: "center",
    color: "#6c757d",
    fontStyle: "italic",
    padding: "15px",
  },
  pdfButton: {
    marginTop: "20px",
    display: "block",
    marginLeft: "auto",
    marginRight: "auto",
    padding: "10px 20px",
  },
};

export default AdminPatientPage;
