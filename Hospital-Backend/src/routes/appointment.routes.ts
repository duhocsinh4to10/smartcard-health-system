import { Router } from 'express';
import { Prisma } from '@prisma/client';
import prisma from '../config/prisma';
import { asyncHandler } from '../helpers/asyncHandler';

const router = Router();
const include = { staff: { select: { id: true, name: true, email: true, details: { select: { specialization: true } } } } };
function scope(actor: { id: string; role: string }): Prisma.AppointmentWhereInput {
  if (actor.role === 'PATIENT') return { patientId: actor.id };
  if (actor.role === 'DOCTOR') return { staffId: actor.id };
  return {};
}
router.get(['/', '/doctor/:staffId'], asyncHandler(async (req, res) => {
  res.json(await prisma.appointment.findMany({ where: { AND: [scope(res.locals.actor), { staffId: req.params.staffId }] }, include, orderBy: { date: 'asc' } }));
}));
router.post('/', asyncHandler(async (req, res) => {
  const { staffId, date, time, patientName, reason } = req.body;
  if (typeof staffId !== 'string' || !await prisma.staff.count({ where: { id: staffId, role: 'DOCTOR' } })) { res.sendStatus(400); return; }
  res.status(201).json(await prisma.appointment.create({ data: { staffId, patientId: res.locals.actor.role === 'PATIENT' ? res.locals.actor.id : null, date: new Date(date), time, reason, patientName } }));
}));
router.get('/:id', asyncHandler(async (req, res) => {
  const row = await prisma.appointment.findFirst({ where: { id: req.params.id, ...scope(res.locals.actor) }, include });
  if (!row) { res.sendStatus(404); return; }
  res.json(row);
}));
router.put('/:id', asyncHandler(async (req, res) => {
  const { date, time, patientName, reason } = req.body;
  const result = await prisma.appointment.updateMany({ where: { id: req.params.id, ...scope(res.locals.actor) }, data: { date: date ? new Date(date) : undefined, time, reason, patientName } });
  res.sendStatus(result.count ? 200 : 404);
}));
router.delete('/:id', asyncHandler(async (req, res) => {
  const result = await prisma.appointment.deleteMany({ where: { id: req.params.id, ...scope(res.locals.actor) } });
  res.sendStatus(result.count ? 204 : 404);
}));
export default router;
