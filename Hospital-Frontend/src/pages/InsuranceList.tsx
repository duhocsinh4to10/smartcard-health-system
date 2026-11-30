// src/components/InsuranceList.tsx
import React from 'react';
import { Table, Button } from 'react-bootstrap';
import InsuranceService, { IInsurance } from '../services/InsuranceService';
const formatDate = (value: string) => new Date(value).toLocaleDateString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });
import '../assets/InsuranceList.css'; // Import your custom CSS

interface InsuranceListProps {
  insurances: IInsurance[];
  onEdit: (insurance: IInsurance) => void; // Callback to handle edit
  onDelete: () => void;                    // Callback to refresh the list after deletion
}

const InsuranceList: React.FC<InsuranceListProps> = ({ insurances, onEdit, onDelete }) => {
  const handleDelete = async (id: string) => {
    if (!window.confirm('Xóa hợp đồng bảo hiểm này?')) return;
    try {
      await InsuranceService.delete(id);
      onDelete(); // Refresh the list after deletion
    } catch (error) {
      console.error('Failed to delete insurance:', error);
    }
  };

  return (
    <div className="insurance-list-container">
      <Table responsive striped bordered hover>
        <thead>
          <tr>
            <th>Mã bảo hiểm</th>
            <th>Số hợp đồng</th>
            <th>Đơn vị bảo hiểm</th>
            <th>Mức bảo hiểm</th>
            <th>Phí bảo hiểm</th>
            <th>Ngày bắt đầu</th>
            <th>Ngày kết thúc</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {insurances.map((insurance) => (
            <tr key={insurance.id}>
              <td>{insurance.insuranceId}</td>
              <td>{insurance.policyNumber}</td>
              <td>{insurance.provider}</td>
              <td>{insurance.coverageAmount}</td>
              <td>{insurance.premium}</td>
              <td>{formatDate(insurance.startDate)}</td>
              <td>{formatDate(insurance.endDate)}</td>
              <td>
                <Button
                  variant="warning"
                  onClick={() => onEdit(insurance)}
                  className="me-2"
                >
                  Chỉnh sửa
                </Button>
                <Button
                  variant="danger"
                  onClick={() => handleDelete(insurance.id!)}
                >
                  Xóa
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* Mobile View Display */}
      <div className="d-md-none">
        {insurances.map((insurance) => (
          <div key={insurance.id} className="mobile-insurance-card">
            <h5>Mã bảo hiểm: {insurance.insuranceId}</h5>
            <p><strong>Số hợp đồng:</strong> {insurance.policyNumber}</p>
            <p><strong>Đơn vị bảo hiểm:</strong> {insurance.provider}</p>
            <p><strong>Mức bảo hiểm:</strong> {insurance.coverageAmount}</p>
            <p><strong>Phí bảo hiểm:</strong> {insurance.premium}</p>
            <p><strong>Ngày bắt đầu:</strong> {formatDate(insurance.startDate)}</p>
            <p><strong>Ngày kết thúc:</strong> {formatDate(insurance.endDate)}</p>
            <div className="mobile-actions">
              <Button variant="warning" onClick={() => onEdit(insurance)} className="me-2">
                Chỉnh sửa
              </Button>
              <Button variant="danger" onClick={() => handleDelete(insurance.id!)}>
                Xóa
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InsuranceList;
