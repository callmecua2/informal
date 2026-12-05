/*
  Warnings:

  - You are about to drop the column `unverifedAccount` on the `User` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "User" DROP COLUMN "unverifedAccount",
ADD COLUMN     "verificationTried" INTEGER,
ALTER COLUMN "status" SET DEFAULT 'PENDING';
