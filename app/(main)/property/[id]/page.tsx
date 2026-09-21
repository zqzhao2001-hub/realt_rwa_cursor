import PropertyDetail from "./PropertyDetail";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  return {
    title: `房产详情 ${id} — RealEstateX`,
    description: "查看房产详细信息，进行代币化份额认购。",
  };
}

export default async function PropertyPage({ params }: Props) {
  const { id } = await params;
  return <PropertyDetail propertyId={id} />;
}
