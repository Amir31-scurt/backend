-- AlterTable
ALTER TABLE "Order" ADD COLUMN     "color" TEXT,
ADD COLUMN     "details" JSONB,
ADD COLUMN     "fabric" TEXT,
ADD COLUMN     "paymentMethod" TEXT;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "isGuest" BOOLEAN DEFAULT false;
