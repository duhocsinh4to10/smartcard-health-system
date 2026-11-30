import { Router, Request } from 'express';
import prisma from '../config/prisma';
import { asyncHandler } from '../helpers/asyncHandler';

const router = Router();
function fields(req: Request) {
  const { insuranceId, policyNumber, provider, coverageAmount, premium, startDate, endDate } = req.body;
  return { insuranceId, policyNumber, provider, coverageAmount: Number(coverageAmount), premium: Number(premium), startDate: new Date(startDate), endDate: new Date(endDate) };
}
router.get('/', asyncHandler(async (_req, res) => {
  res.json(await prisma.insurance.findMany({ where: { ownerId: res.locals.actor.id } }));
}));
router.get('/:id', asyncHandler(async (req, res) => {
  const row = await prisma.insurance.findFirst({ where: { id: req.params.id, ownerId: res.locals.actor.id } });
  if (!row) { res.sendStatus(404); return; }
  res.json(row);
}));
router.post('/', asyncHandler(async (req, res) => {
  res.status(201).json(await prisma.insurance.create({ data: { ...fields(req), ownerId: res.locals.actor.id } }));
}));
router.put('/:id', asyncHandler(async (req, res) => {
  const result = await prisma.insurance.updateMany({ where: { id: req.params.id, ownerId: res.locals.actor.id }, data: fields(req) });
  if (!result.count) { res.sendStatus(404); return; }
  res.json({ id: req.params.id });
}));
router.delete('/:id', asyncHandler(async (req, res) => {
  const result = await prisma.insurance.deleteMany({ where: { id: req.params.id, ownerId: res.locals.actor.id } });
  res.sendStatus(result.count ? 204 : 404);
}));
export default router;
