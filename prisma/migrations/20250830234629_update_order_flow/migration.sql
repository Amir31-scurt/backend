/*
  Warnings:

  - Added the required column `updatedAt` to the `Order` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Order" DROP CONSTRAINT "Order_modelId_fkey";

-- AlterTable
ALTER TABLE "Order" ADD COLUMN     "aiGeneratedImageUrl" TEXT,
ADD COLUMN     "previewImageUrl" TEXT,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL,
ALTER COLUMN "modelId" DROP NOT NULL,
ALTER COLUMN "status" SET DEFAULT 'VALIDATION_PENDING';

-- AddForeignKey
ALTER TABLE "Order" ADD CONSTRAINT "Order_modelId_fkey" FOREIGN KEY ("modelId") REFERENCES "Model"("id") ON DELETE SET NULL ON UPDATE CASCADE;
