/*
  Warnings:

  - You are about to drop the column `inseam` on the `Measurement` table. All the data in the column will be lost.
  - You are about to drop the column `weight` on the `Measurement` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Measurement" DROP COLUMN "inseam",
DROP COLUMN "weight",
ADD COLUMN     "label" TEXT NOT NULL DEFAULT 'Mesure principale',
ALTER COLUMN "height" DROP NOT NULL,
ALTER COLUMN "chest" DROP NOT NULL,
ALTER COLUMN "waist" DROP NOT NULL,
ALTER COLUMN "hips" DROP NOT NULL,
ALTER COLUMN "shoulder" DROP NOT NULL,
ALTER COLUMN "sleeve" DROP NOT NULL;
