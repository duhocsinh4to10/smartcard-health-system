const { test } = require('node:test');
const assert = require('node:assert/strict');
const url = 'http://localhost:3000/api/v1';
async function login(email) {
  const res = await fetch(url + '/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password: 'Password123!' }) });
  assert.equal(res.status, 200);
  const data = await res.json();
  assert.ok(data.token);
  assert.equal('password' in data.staffDetails, false);
  return { Authorization: 'Bearer ' + data.token, 'Content-Type': 'application/json' };
}
test('Dữ liệu lịch khám yêu cầu đăng nhập', async () => {
  assert.equal((await fetch(url + '/appointments')).status, 401);
});
test('Bệnh nhân đặt lịch, bác sĩ thấy lịch và bệnh nhân hủy được lịch vừa đặt', async () => {
  const patient = await login('patient@local.test');
  const doctor = await login('doctor@local.test');
  const res = await fetch(url + '/staff?role=DOCTOR', { headers: patient });
  assert.equal(res.status, 200);
  const staff = (await res.json()).find(d => d.email === 'doctor@local.test');
  assert.ok(staff?.id);
  assert.equal('password' in staff, false);
  const create = await fetch(url + '/appointments', { method: 'POST', headers: patient,
    body: JSON.stringify({ staffId: staff.id, date: new Date().toISOString(), time: '09:00', reason: 'Kiểm thử local', patientName: 'Bệnh nhân kiểm thử' }) });
  assert.equal(create.status, 201);
  const row = await create.json();
  try {
    for (const headers of [patient, doctor]) {
      const list = await fetch(url + '/appointments', { headers });
      assert.equal(list.status, 200);
      assert.ok((await list.json()).some(a => a.id === row.id && a.staff.id === staff.id));
    }
  } finally {
    assert.equal((await fetch(url + '/appointments/' + row.id, { method: 'DELETE', headers: patient })).status, 204);
  }
});
test('Lịch sử thanh toán cần đăng nhập và API từ chối dữ liệu thẻ trực tiếp', async () => {
  assert.equal((await fetch(url + '/payment')).status, 401);
  const headers = await login('patient@local.test');
  const res = await fetch(url + '/payment', { method: 'POST', headers, body: JSON.stringify({ cardNumber: 'demo' }) });
  assert.equal(res.status, 400);
});

test('Bệnh nhân xem được lịch sử khám mẫu của mình', async () => {
  const headers = await login('patient@local.test');
  const res = await fetch(url + '/patient-diagnosis/patient/me', { headers });
  assert.equal(res.status, 200);
  const rows = await res.json();
  assert.ok(rows.some(row => row.prescriptionId === 'RX-LOCAL-0001'));
});
