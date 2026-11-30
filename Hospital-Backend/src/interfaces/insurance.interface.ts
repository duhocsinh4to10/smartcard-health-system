export default interface IInsurance {
  insuranceId: string;
  policyNumber: string;
  provider: string;
  coverageAmount: number;
  premium: number;
  startDate: Date;
  endDate: Date;
}
