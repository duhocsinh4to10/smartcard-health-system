export default interface IPayment {
  cardNumber: string;
  cardHolder: string;
  expirationDate: string;
  cvv: string;
  amount: number;
  status: 'pending' | 'completed' | 'failed';
}
