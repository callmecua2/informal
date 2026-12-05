/*
  Warnings:

  - You are about to drop the column `verificationTried` on the `User` table. All the data in the column will be lost.
  - You are about to drop the `Post` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "workType" AS ENUM ('New', 'Urgent', 'PartTime', 'Freelance');

-- AlterTable
ALTER TABLE "User" DROP COLUMN "verificationTried",
ADD COLUMN     "skills" TEXT[];

-- DropTable
DROP TABLE "Post";

-- DropEnum
DROP TYPE "postType";

-- CreateTable
CREATE TABLE "JobPost" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "createdBy" TEXT NOT NULL,
    "salary" INTEGER,
    "location" TEXT,
    "workType" "workType" NOT NULL DEFAULT 'New',
    "requirements" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "JobPost_pkey" PRIMARY KEY ("id")
);
