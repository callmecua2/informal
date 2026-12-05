/*
  Warnings:

  - Made the column `newOTP` on table `User` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "User" ALTER COLUMN "newOTP" SET NOT NULL;
