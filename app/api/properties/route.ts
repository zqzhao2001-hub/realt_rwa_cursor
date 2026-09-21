import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

function transformProperty(p: Record<string, unknown>) {
  return {
    id: p.id,
    name: p.name,
    location: p.location,
    address: p.address,
    total_value: p.totalValue,
    token_price: p.tokenPrice,
    apy: p.apy,
    total_tokens: p.totalTokens,
    sold_tokens: p.soldTokens,
    tags: JSON.parse(p.tags as string),
    image_url: p.imageUrl,
    gallery: JSON.parse(p.gallery as string),
    description: p.description,
    highlights: JSON.parse(p.highlights as string),
    property_type: p.propertyType,
    bedrooms: p.bedrooms,
    bathrooms: p.bathrooms,
    sqft: p.sqft,
    lot_size: p.lotSize,
    year_built: p.yearBuilt,
    monthly_rent: p.monthlyRent,
    deal_deadline: p.dealDeadline,
    valuation: {
      land_value: p.landValue,
      building_value: p.buildingValue,
      improvement_value: p.improvementValue,
      market_appreciation: p.marketAppreciation,
      assessed_total: p.assessedTotal,
      valuation_date: p.valuationDate,
      appraiser: p.appraiser,
    },
    rental_analysis: {
      gross_rent_monthly: p.grossRentMonthly,
      property_mgmt_fee: p.propertyMgmtFee,
      insurance_monthly: p.insuranceMonthly,
      property_tax_monthly: p.propertyTaxMonthly,
      maintenance_monthly: p.maintenanceMonthly,
      net_rent_monthly: p.netRentMonthly,
    },
    token_details: {
      token_standard: p.tokenStandard,
      blockchain: p.blockchain,
      contract_address: p.contractAddress,
      rent_start_date: p.rentStartDate,
    },
  };
}

export async function GET() {
  const properties = await prisma.property.findMany({
    where: { isActive: true },
  });

  return NextResponse.json({
    properties: properties.map(transformProperty),
    updated_at: new Date().toISOString(),
  });
}
