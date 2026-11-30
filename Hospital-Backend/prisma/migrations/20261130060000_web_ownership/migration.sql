ALTER TABLE "Appointment" ADD COLUMN "patientId" TEXT;
ALTER TABLE "Insurance" ADD COLUMN "ownerId" TEXT;
CREATE TABLE "Checkout" ("sessionId" TEXT PRIMARY KEY, "ownerId" TEXT NOT NULL, "amount" INTEGER NOT NULL, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX "Checkout_ownerId_idx" ON "Checkout" ("ownerId");
