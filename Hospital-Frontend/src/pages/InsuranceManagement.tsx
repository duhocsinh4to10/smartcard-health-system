import { useList } from '../services/useList';
import { ListStatus } from '../components/ListStatus';
// src/pages/InsuranceManagement.tsx
import React, { useState } from 'react';
import InsuranceForm from '../pages/InsuranceForm';
import InsuranceList from '../pages/InsuranceList';
import { IInsurance } from '../services/InsuranceService';

const InsuranceManagement: React.FC = () => {
  const list = useList<IInsurance>('/api/insurance');
  const [selectedInsurance, setSelectedInsurance] = useState<IInsurance | undefined>(undefined);

  // This will be called after a successful create/update operation
  const handleSuccess = () => {
    list.retry(); // Fetch the updated list of insurances
    setSelectedInsurance(undefined); // Reset the form
  };

  return (
    <div className="container mt-5">
      <h1>Quản lý bảo hiểm</h1>
      <InsuranceForm insurance={selectedInsurance} onSuccess={handleSuccess} />
      <hr />
      <ListStatus {...list} empty="Chưa có hợp đồng bảo hiểm." />
      <InsuranceList insurances={list.rows} onEdit={setSelectedInsurance} onDelete={list.retry} />
    </div>
  );
};

export default InsuranceManagement;
