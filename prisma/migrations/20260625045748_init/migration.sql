-- CreateTable
CREATE TABLE "Admin" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "username" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "Property" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "totalValue" REAL NOT NULL,
    "tokenPrice" REAL NOT NULL,
    "apy" REAL NOT NULL,
    "totalTokens" INTEGER NOT NULL,
    "soldTokens" INTEGER NOT NULL DEFAULT 0,
    "propertyType" TEXT NOT NULL,
    "bedrooms" INTEGER NOT NULL,
    "bathrooms" INTEGER NOT NULL,
    "sqft" INTEGER NOT NULL,
    "lotSize" REAL NOT NULL,
    "yearBuilt" INTEGER NOT NULL,
    "monthlyRent" REAL NOT NULL,
    "dealDeadline" TEXT NOT NULL,
    "imageUrl" TEXT NOT NULL,
    "gallery" TEXT NOT NULL,
    "tags" TEXT NOT NULL,
    "highlights" TEXT NOT NULL,
    "landValue" REAL NOT NULL,
    "buildingValue" REAL NOT NULL,
    "improvementValue" REAL NOT NULL,
    "marketAppreciation" REAL NOT NULL,
    "assessedTotal" REAL NOT NULL,
    "valuationDate" TEXT NOT NULL,
    "appraiser" TEXT NOT NULL,
    "grossRentMonthly" REAL NOT NULL,
    "propertyMgmtFee" REAL NOT NULL,
    "insuranceMonthly" REAL NOT NULL,
    "propertyTaxMonthly" REAL NOT NULL,
    "maintenanceMonthly" REAL NOT NULL,
    "netRentMonthly" REAL NOT NULL,
    "tokenStandard" TEXT NOT NULL,
    "blockchain" TEXT NOT NULL,
    "contractAddress" TEXT NOT NULL,
    "rentStartDate" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "Admin_username_key" ON "Admin"("username");
