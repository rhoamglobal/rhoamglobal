import { useEffect, useState } from "react";
import { LatLngBounds } from "leaflet";
import { Property } from "@/components/map/types";

type Args = {
  bounds: LatLngBounds | null;
  category: string;
  search: string;
  maxPrice?: number;
};

export function usePropertySearch({
  bounds,
  category,
  search,
  maxPrice,
}: Args) {
  const [properties, setProperties] = useState<Property[]>([]);

  useEffect(() => {
    // We fetch properties even if bounds are null initially, but maybe only if there is a search or category
    // For now, let's follow the existing logic but keep it unified.

    let url = `/api/property?category=${category}&search=${encodeURIComponent(search)}`;

    if (bounds) {
      const north = bounds.getNorth();
      const south = bounds.getSouth();
      const east = bounds.getEast();
      const west = bounds.getWest();
      url += `&north=${north}&south=${south}&east=${east}&west=${west}`;
    }

    if (maxPrice) {
      url += `&maxPrice=${maxPrice}`;
    }

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          // Normalize lat/lng to latitude/longitude if needed
          const normalized = data.map((p: any) => ({
            ...p,
            latitude: p.latitude ?? p.lat,
            longitude: p.longitude ?? p.lng,
          }));
          setProperties(normalized);
        } else {
          setProperties([]);
        }
      })
      .catch(() => setProperties([]));
  }, [bounds, category, search, maxPrice]);

  return properties;
}
