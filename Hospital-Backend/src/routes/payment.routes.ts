import { Router } from 'express';
import Stripe from 'stripe';
import prisma from '../config/prisma';
import { asyncHandler } from '../helpers/asyncHandler';

const router = Router();
router.post('/', asyncHandler(async (req, res) => {
  if (Object.keys(req.body || {}).length) { res.sendStatus(400); return; }
  const key = process.env.STRIPE_SECRET_KEY;
  const price = process.env.STRIPE_PRICE_ID;
  if (!key || !price) { res.status(503).json({ message: 'Cổng thanh toán chưa được cấu hình.' }); return; }
  const origin = process.env.FRONTEND_ORIGIN || 'http://localhost:5173';
  const stripe = new Stripe(key);
  const session = await stripe.checkout.sessions.create({
    locale: 'vi', mode: 'payment', line_items: [{ price, quantity: 1 }],
    client_reference_id: res.locals.actor.id,
    success_url: origin + '/payment-list', cancel_url: origin + '/choose-payment'
  });
  await prisma.checkout.create({ data: { sessionId: session.id, ownerId: res.locals.actor.id, amount: session.amount_total ?? 0 } });
  res.status(201).json({ url: session.url });
}));
router.get('/', asyncHandler(async (_req, res) => {
  const rows = await prisma.checkout.findMany({ where: { ownerId: res.locals.actor.id }, orderBy: { createdAt: 'desc' } });
  if (!rows.length) { res.json([]); return; }
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) { res.sendStatus(503); return; }
  const stripe = new Stripe(key);
  const payments = await Promise.all(rows.map(async row => {
    const session = await stripe.checkout.sessions.retrieve(row.sessionId);
    return { id: row.sessionId, createdAt: row.createdAt, total: session.amount_total, currency: session.currency, status: session.payment_status };
  }));
  res.json(payments);
}));
export default router;
