-- Typed payment methods, change log and the delivery-fee marker (docs/10, revision 2).
CREATE TYPE "PaymentKind" AS ENUM ('BANK', 'HANDLE', 'MOBILE', 'REMITTANCE', 'CRYPTO', 'MANUAL');

ALTER TABLE "PaymentMethod" ADD COLUMN "kind" "PaymentKind" NOT NULL DEFAULT 'MANUAL',
ADD COLUMN "fields" JSONB NOT NULL DEFAULT '{}',
ADD COLUMN "qr" BYTEA,
ADD COLUMN "qrType" TEXT;

ALTER TABLE "Order" ADD COLUMN "deliverySet" BOOLEAN NOT NULL DEFAULT false;
-- Orders already confirmed had their fee entered; pickup orders have none.
UPDATE "Order" SET "deliverySet" = true WHERE "status" <> 'NEW' OR "fulfilment" = 'PICKUP';

CREATE TABLE "PaymentMethodLog" (
    "id" TEXT NOT NULL,
    "methodId" TEXT NOT NULL,
    "adminEmail" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "PaymentMethodLog_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "PaymentMethodLog_methodId_createdAt_idx" ON "PaymentMethodLog"("methodId", "createdAt");

UPDATE "PaymentMethod" SET "kind" = 'BANK' WHERE "id" IN ('domestic-bank-transfer', 'international-wire-swift', 'sepa-transfer', 'ach-transfer', 'uk-faster-payments');
UPDATE "PaymentMethod" SET "kind" = 'HANDLE' WHERE "id" IN ('interac-e-transfer', 'zelle', 'venmo', 'cash-app', 'apple-cash', 'chime', 'paypal', 'wise', 'revolut', 'payoneer', 'skrill', 'neteller', 'upi', 'alipay', 'wechat-pay');
UPDATE "PaymentMethod" SET "kind" = 'MOBILE' WHERE "id" IN ('mtn-momo', 'orange-money', 'm-pesa', 'airtel-money', 'gcash');
UPDATE "PaymentMethod" SET "kind" = 'REMITTANCE' WHERE "id" IN ('western-union', 'moneygram', 'remitly', 'worldremit');
UPDATE "PaymentMethod" SET "kind" = 'CRYPTO' WHERE "id" IN ('bitcoin', 'usdt', 'usdc');

-- 24 more methods, all switched off.
INSERT INTO "PaymentMethod" ("id", "name", "group", "kind", "countries", "sort") VALUES
('pix', 'Pix', 'Latin America', 'HANDLE', ARRAY['BR']::TEXT[], 261),
('mercado-pago', 'Mercado Pago', 'Latin America', 'HANDLE', ARRAY['AR', 'BR', 'CL', 'CO', 'MX', 'PE', 'UY']::TEXT[], 262),
('spei', 'SPEI', 'Latin America', 'BANK', ARRAY['MX']::TEXT[], 263),
('pse', 'PSE', 'Latin America', 'BANK', ARRAY['CO']::TEXT[], 264),
('yape', 'Yape', 'Latin America', 'HANDLE', ARRAY['PE']::TEXT[], 265),
('bizum', 'Bizum', 'Europe', 'HANDLE', ARRAY['ES']::TEXT[], 266),
('swish', 'Swish', 'Europe', 'HANDLE', ARRAY['SE']::TEXT[], 267),
('vipps', 'Vipps', 'Europe', 'HANDLE', ARRAY['NO']::TEXT[], 268),
('mobilepay', 'MobilePay', 'Europe', 'HANDLE', ARRAY['DK', 'FI']::TEXT[], 269),
('twint', 'TWINT', 'Europe', 'HANDLE', ARRAY['CH']::TEXT[], 270),
('blik', 'BLIK', 'Europe', 'HANDLE', ARRAY['PL']::TEXT[], 271),
('payid', 'PayID', 'Bank', 'HANDLE', ARRAY['AU']::TEXT[], 65),
('paynow', 'PayNow', 'Asia', 'HANDLE', ARRAY['SG']::TEXT[], 291),
('promptpay', 'PromptPay', 'Asia', 'HANDLE', ARRAY['TH']::TEXT[], 292),
('duitnow', 'DuitNow', 'Asia', 'HANDLE', ARRAY['MY']::TEXT[], 293),
('paytm', 'Paytm', 'Asia', 'HANDLE', ARRAY['IN']::TEXT[], 294),
('bkash', 'bKash', 'Asia', 'MOBILE', ARRAY['BD']::TEXT[], 295),
('jazzcash', 'JazzCash', 'Asia', 'MOBILE', ARRAY['PK']::TEXT[], 296),
('easypaisa', 'Easypaisa', 'Asia', 'MOBILE', ARRAY['PK']::TEXT[], 297),
('wave', 'Wave', 'Mobile money', 'MOBILE', ARRAY['SN', 'CI', 'ML', 'BF', 'GM', 'UG']::TEXT[], 251),
('moov-money', 'Moov Money', 'Mobile money', 'MOBILE', ARRAY['BJ', 'CI', 'TG', 'BF', 'NE']::TEXT[], 252),
('opay', 'OPay', 'Mobile money', 'MOBILE', ARRAY['NG', 'EG', 'PK']::TEXT[], 253),
('ethereum', 'Ethereum', 'Crypto', 'CRYPTO', ARRAY[]::TEXT[], 321),
('litecoin', 'Litecoin', 'Crypto', 'CRYPTO', ARRAY[]::TEXT[], 322)
ON CONFLICT ("id") DO NOTHING;
