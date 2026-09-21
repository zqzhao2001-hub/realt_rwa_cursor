"use client";

import { useState, useEffect, useCallback } from "react";
import PropertyCard from "./PropertyCard";
import FilterBar from "./FilterBar";
import SkeletonCard from "@/components/shared/SkeletonCard";
import PurchaseModal from "@/components/shared/PurchaseModal";
import type { Property } from "@/lib/mock-data";

export default function PropertyGrid() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState("apy-desc");
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const fetchProperties = useCallback(async () => {
    try {
      const res = await fetch("/api/properties");
      const data = await res.json();
      setProperties(data.properties);
    } catch {
      // noop
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProperties();
    const interval = setInterval(fetchProperties, 30000);
    return () => clearInterval(interval);
  }, [fetchProperties]);

  const handlePurchase = (property: Property) => {
    setSelectedProperty(property);
    setModalOpen(true);
  };

  const sortedProperties = [...properties].sort((a, b) => {
    switch (sortBy) {
      case "apy-desc":
        return b.apy - a.apy;
      case "price-asc":
        return a.token_price - b.token_price;
      case "progress-desc":
        return b.sold_tokens / b.total_tokens - a.sold_tokens / a.total_tokens;
      default:
        return 0;
    }
  });

  return (
    <>
      <FilterBar sortBy={sortBy} onSortChange={setSortBy} />

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedProperties.map((property, i) => (
            <PropertyCard
              key={property.id}
              property={property}
              index={i}
              onPurchase={handlePurchase}
            />
          ))}
        </div>
      )}

      <PurchaseModal
        property={selectedProperty}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </>
  );
}
