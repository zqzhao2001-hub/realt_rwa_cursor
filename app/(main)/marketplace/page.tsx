import PropertyGrid from "@/components/marketplace/PropertyGrid";

export const metadata = {
  title: "房产市场 — RealEstateX",
  description: "浏览精选的代币化房产投资机会，$50起投，年化收益高达14.6%。",
};

export default function MarketplacePage() {
  return (
    <div className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            房产市场
          </h1>
          <p className="text-gray-500 text-lg">
            精选全美优质房产，代币化份额认购，每月自动分红
          </p>
        </div>
        <PropertyGrid />
      </div>
    </div>
  );
}
