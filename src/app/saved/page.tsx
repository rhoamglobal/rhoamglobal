"use client";

import { useEffect, useState } from "react";
import { Property } from "@/components/map/types";
import SavedPropertyCard from "@/components/cards/SavedPropertyCard";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { useAuth } from "@/components/providers/AuthProvider";

export const dynamic = "force-dynamic";

export default function SavedPage() {
  const { user } = useAuth();
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSaved = async () => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(`/api/saved?userId=${user.id}`, {
          cache: "no-store",
        });
        const data = await res.json();
        setProperties(data);
      } catch (err) {
        console.error("Failed to fetch saved properties", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSaved();
  }, [user]);

  const handleRemove = (id: string) => {
    setProperties((prev) => prev.filter((p) => p.id !== id));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white px-6 py-6">
        <div className="mb-6">
          <div className="h-6 w-40 bg-gray-200 rounded animate-pulse" />
          <div className="h-4 w-60 bg-gray-200 rounded mt-2 animate-pulse" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="h-64 w-full bg-gray-200 rounded-2xl" />
              <div className="mt-3 space-y-2">
                <div className="h-4 bg-gray-200 rounded w-3/4" />
                <div className="h-3 bg-gray-200 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-white px-6 py-8">
        <div className="mb-10">
          <h1 className="text-3xl font-semibold text-gray-900">
            Saved homes
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Your curated collection
          </p>
        </div>

        {properties.length === 0 && (
          <div className="flex flex-col items-center justify-center py-28 text-center">
            <div className="text-6xl mb-4">🤍</div>
            <h2 className="text-lg font-medium text-gray-900">
              No saved homes yet
            </h2>
            <p className="text-gray-500 text-sm mt-2 max-w-sm">
              Start exploring properties and tap the heart icon to save your favorites.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {properties.map((property) => (
            <SavedPropertyCard
              key={property.id}
              property={property}
              onRemove={handleRemove}
            />
          ))}
        </div>
      </div>
    </ProtectedRoute>
  );
}
