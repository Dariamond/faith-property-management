-- DefaultValue for currency
ALTER TABLE "Property" ALTER COLUMN "currency" SET DEFAULT 'USD';
ALTER TABLE "Payment" ALTER COLUMN "currency" SET DEFAULT 'USD';

-- Normalize existing NGN rows to USD
UPDATE "Property" SET "currency" = 'USD' WHERE "currency" = 'NGN';
UPDATE "Payment" SET "currency" = 'USD' WHERE "currency" = 'NGN';
