package vn.smartcard.healthcare;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.atomic.AtomicInteger;

@RestController
@RequestMapping("/api/reception")
@CrossOrigin(origins = "http://localhost:5173")
public class ReceptionController {
  private final AtomicInteger sequence = new AtomicInteger(24081);
  private final List<Patient> patients = new CopyOnWriteArrayList<>(List.of(
      new Patient("BN-24081", "Nguyễn Minh Anh", 32, "090 234 1789", "Khám nội tổng quát", 250000, "Đang chờ"),
      new Patient("BN-24080", "Trần Quốc Bảo", 46, "091 882 4451", "Tái khám", 180000, "Đã tiếp nhận")
  ));
  @GetMapping("/patients") public List<Patient> patients() { return patients; }
  @PostMapping("/patients") @ResponseStatus(HttpStatus.CREATED)
  public Patient create(@Valid @RequestBody NewPatient request) { var p = new Patient("BN-" + sequence.incrementAndGet(), request.name(), request.age(), request.phone(), request.reason(), request.amount(), "Đang chờ"); patients.add(0, p); return p; }
  @PostMapping("/patients/{id}/payment") public Patient payment(@PathVariable String id) { return patients.stream().filter(p -> p.id().equals(id)).findFirst().map(p -> { var paid = p.paid(); patients.set(patients.indexOf(p), paid); return paid; }).orElseThrow(); }
  public record Patient(String id, String name, int age, String phone, String reason, int amount, String status) { Patient paid() { return new Patient(id, name, age, phone, reason, amount, "Đã thanh toán"); } }
  public record NewPatient(@NotBlank String name, @Min(0) int age, @NotBlank String phone, @NotBlank String reason, @Min(0) int amount) {}
}
