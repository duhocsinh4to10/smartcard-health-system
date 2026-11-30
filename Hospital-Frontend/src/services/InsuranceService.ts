import { apiFetch } from './api';
// src/services/InsuranceService.ts
export interface IInsurance {
    id?: string;
    insuranceId: string;
    policyNumber: string;
    provider: string;
    coverageAmount: number;
    premium: number;
    startDate: string;
    endDate: string;
  }
  
  const API_URL = '/api/insurance';
  
  class InsuranceService {
    async getAll(): Promise<IInsurance[]> {
      const response = await apiFetch(API_URL);
      if (!response.ok) {
        throw new Error('Chưa tải được danh sách bảo hiểm.');
      }
      return response.json();
    }
  
    async get(id: string): Promise<IInsurance> {
      const response = await apiFetch(`${API_URL}/${id}`);
      if (!response.ok) {
        throw new Error('Chưa tải được bảo hiểm.');
      }
      return response.json();
    }
  
    async create(insurance: IInsurance): Promise<IInsurance> {
      const response = await apiFetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(insurance),
      });
      if (!response.ok) {
        throw new Error('Chưa tạo được bảo hiểm.');
      }
      return response.json();
    }
  
    async update(id: string, insurance: IInsurance): Promise<IInsurance> {
      const response = await apiFetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(insurance),
      });
      if (!response.ok) {
        throw new Error('Chưa cập nhật được bảo hiểm.');
      }
      return response.json();
    }
  
    async delete(id: string): Promise<void> {
      const response = await apiFetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (!response.ok) {
        throw new Error('Chưa xóa được bảo hiểm.');
      }
    }
  }
  
  export default new InsuranceService();
  