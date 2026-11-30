import { useList } from '../services/useList';
import { ListStatus } from '../components/ListStatus';
import { apiFetch } from '../services/api';
import React, { useState, CSSProperties } from "react";
import { Table, Button, Alert, Container } from "react-bootstrap";
import { useParams, useNavigate } from "react-router-dom";
import QRCode from "react-qr-code";

// Interface for diagnosis information
interface IPatientDiagnosis {
  id: string;
  prescriptionId: string;
  prescriptionDate: string; // Adjust format if necessary
  diagnosis: string;
  additionalNotes: string;
}

const DiagnosisListPage: React.FC = () => {
  const { patientId } = useParams<{ patientId: string }>(); // Get patientId from URL params
  const canEdit = ['DOCTOR', 'ADMIN'].includes(localStorage.getItem('role') || '');
  const navigate = useNavigate();
  const list = useList<IPatientDiagnosis>('/api/v1/patient-diagnosis/patient/' + patientId);
  const diagnoses = list.rows;
  const [message, setMessage] = useState<string | null>(null);
  const [showQRCode, setShowQRCode] = useState(false); // State to toggle QR code visibility

  // Handle view diagnosis details
  const handleViewDetails = (id: string) => {
    navigate(`/diagnosis-details/${id}`); // Navigate to the diagnosis details page
  };

  // Handle delete diagnosis
  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      "Bạn muốn xóa chẩn đoán này?"
    );
    if (!confirmed) return;

    try {
      const response = await apiFetch(
        `/api/v1/patient-diagnosis/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Chưa xóa được chẩn đoán.");
      }

      // Remove deleted diagnosis from the list
      list.retry();
      setMessage("Đã xóa chẩn đoán.");
    } catch (error) {
      console.error("Chưa xóa được chẩn đoán.:", error);
      setMessage("Chưa xóa được chẩn đoán.");
    }
  };

  // Handle update diagnosis
  const handleUpdate = (id: string) => {
    navigate(`/update-diagnosis/${id}`); // Navigate to the update diagnosis form
  };

  // Toggle QR code visibility
  const handleGenerateQRCode = () => {
    setShowQRCode(!showQRCode); // Toggle the QR code display
  };

  // Get the current URL
  const currentUrl = window.location.href;

  return (
    <Container style={styles.container}>
      <h1 style={styles.title}>Lịch sử khám</h1>
      {message && (
        <Alert
          variant={message.startsWith("Đã") ? "success" : "danger"}
          style={styles.alert}
        >
          {message}
        </Alert>
      )}

      {/* Button to generate the QR code */}
      <Button
        variant="primary"
        onClick={handleGenerateQRCode}
        className="mb-3"
        style={styles.button}
      >
        {showQRCode ? "Ẩn mã QR" : "Tạo mã QR"}
      </Button>

      {/* Display the QR code if the state is toggled on */}
      {showQRCode && (
        <div style={styles.qrCodeContainer}>
          <QRCode value={currentUrl} size={256} />
        </div>
      )}

      <ListStatus {...list} empty="Bệnh nhân chưa có chẩn đoán." />
      {diagnoses.length > 0 ? (
        <Table className="directory-table" striped bordered hover responsive="sm" style={styles.table}>
          <thead style={styles.tableHeader}>
            <tr>
              <th style={styles.tableCell}>Mã đơn thuốc</th>
              <th style={styles.tableCell}>Ngày kê đơn</th>
              <th style={styles.tableCell}>Chẩn đoán</th>
              <th style={styles.tableCell}>Ghi chú</th>
              <th style={styles.actionCell}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {diagnoses.map((diagnosis) => (
              <tr key={diagnosis.id}>
                <td data-label="Mã đơn thuốc" style={styles.tableCell}>{diagnosis.prescriptionId}</td>
                <td data-label="Ngày kê đơn" style={styles.tableCell}>
                  {new Date(diagnosis.prescriptionDate).toLocaleDateString('vi-VN')}
                </td>
                <td data-label="Chẩn đoán" style={styles.tableCell}>{diagnosis.diagnosis}</td>
                <td data-label="Ghi chú" style={styles.tableCell}>{diagnosis.additionalNotes}</td>
                <td style={styles.actionCell}>
                  <Button
                    variant="info"
                    className="me-2"
                    onClick={() => handleViewDetails(diagnosis.id)}
                    style={{ ...styles.actionButton, ...styles.infoButton }}
                  >
                    Xem chi tiết
                  </Button>
                  {canEdit && <><Button
                    variant="warning"
                    className="me-2"
                    onClick={() => handleUpdate(diagnosis.id)}
                    style={{ ...styles.actionButton, ...styles.warningButton }}
                  >
                    Cập nhật
                  </Button>
                  <Button
                    variant="danger"
                    onClick={() => handleDelete(diagnosis.id)}
                    style={{ ...styles.actionButton, ...styles.dangerButton }}
                  >
                    Xóa
                  </Button></>}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : null}
    </Container>
  );
};

const styles: { [key: string]: CSSProperties } = {
  container: {
    padding: "30px",
    marginTop: "60px",
    //marginTop: "0px",
    marginBottom: "60px",
    backgroundColor: "#f8f9fa",
    borderRadius: "10px",
    border: "4px solid #08796e",
    boxShadow: "0 6px 12px rgba(0, 0, 0, 0.1)",
    maxWidth: "1300px",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
    color: "black",
    fontFamily: "Arial, sans-serif",
  },
  alert: {
    textAlign: "center",
    marginBottom: "20px",
  },
  button: {
    display: "block",
    margin: "0 auto",
    padding: "10px 20px",
  },
  qrCodeContainer: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "20px",
  },
  table: {
    margin: "20px 0",
    borderCollapse: "collapse",
  },
  tableHeader: {
    fontSize: "14px",
    backgroundColor: "#08796e",
    color: "#ffffff",
  },
  tableCell: {
    padding: "12px 15px",
    border: "1px solid #dee2e6",
    textAlign: "left",
    fontWeight: "bold",
  },
  actionCell: {
    padding: "12px 15px",
    display: "flex",
    justifyContent: "space-around",
    alignItems: "center",
  },
  actionButton: {
    padding: "5px 8px",
    marginRight: "2px",
    borderRadius: "5px",
    whiteSpace: "nowrap",
    transition: "background-color 0.3s ease, border-color 0.3s ease", // Smooth transition for both background and border
  },
  infoButton: {
    backgroundColor: "#17a2b8",
    borderColor: "#17a2b8",
  },
  warningButton: {
    backgroundColor: "#ffc107",
    borderColor: "#ffc107",
  },
  dangerButton: {
    backgroundColor: "#dc3545",
    borderColor: "#dc3545",
  },
  noData: {
    textAlign: "center",
    color: "#6c757d",
  },
};

export default DiagnosisListPage;
