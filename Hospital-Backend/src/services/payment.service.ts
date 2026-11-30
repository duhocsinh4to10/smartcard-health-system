import PaymentRepository from '../repository/payment.repository';
class PaymentService {
  private readonly repository = new PaymentRepository();
  create(data: any) { return this.repository.create(data); }
  findAll() { return this.repository.findAll(); }
  findById(id: string) { return this.repository.findById(id); }
  delete(id: string) { return this.repository.delete(id); }
}
export default PaymentService;
