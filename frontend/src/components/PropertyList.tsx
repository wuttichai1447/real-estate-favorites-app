"use client";

import { useState, useEffect } from "react";
import type { Property } from "@/types";
import { fetchUserFavorites, toggleFavorite } from "@/services/api";
import PropertyCard from "./PropertyCard";
import styles from "./PropertyList.module.css";

interface PropertyListProps {
  properties: Property[];
  userId: string;
}

export default function PropertyList({ properties, userId }: PropertyListProps) {
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [loadingFavorites, setLoadingFavorites] = useState<Set<string>>(new Set());
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!userId) {
      setFavorites(new Set());
      setIsLoading(false);
      return;
    }

    const loadFavorites = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const favoriteIds = await fetchUserFavorites(userId);
        setFavorites(new Set(favoriteIds));
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load favorites");
        console.error("Error loading favorites:", err);
      } finally {
        setIsLoading(false);
      }
    };

    loadFavorites();
  }, [userId]);

  const handleToggleFavorite = async (propertyId: string) => {
    if (!userId) {
      setError("Please select a user first");
      return;
    }

    const isCurrentlyFavorite = favorites.has(propertyId);
    const newFavoriteState = !isCurrentlyFavorite;

    // Optimistic update
    setFavorites((prev) => {
      const next = new Set(prev);
      if (newFavoriteState) {
        next.add(propertyId);
      } else {
        next.delete(propertyId);
      }
      return next;
    });

    setLoadingFavorites((prev) => new Set(prev).add(propertyId));

    try {
      const updatedFavorites = await toggleFavorite(userId, propertyId, newFavoriteState);
      setFavorites(new Set(updatedFavorites));
    } catch (err) {
      // Rollback on error
      setFavorites((prev) => {
        const next = new Set(prev);
        if (isCurrentlyFavorite) {
          next.add(propertyId);
        } else {
          next.delete(propertyId);
        }
        return next;
      });
      setError(err instanceof Error ? err.message : "Failed to update favorite");
      console.error("Error toggling favorite:", err);
    } finally {
      setLoadingFavorites((prev) => {
        const next = new Set(prev);
        next.delete(propertyId);
        return next;
      });
    }
  };

  if (error && !isLoading) {
    return (
      <div className={styles.errorContainer}>
        <p className={styles.errorMessage}>⚠️ {error}</p>
        <button onClick={() => setError(null)} className={styles.dismissButton}>
          Dismiss
        </button>
      </div>
    );
  }

  if (properties.length === 0) {
    return <p className={styles.emptyMessage}>No properties available.</p>;
  }

  return (
    <div className={styles.container}>
      {isLoading && <p className={styles.loadingMessage}>Loading favorites...</p>}
      <div className={styles.grid}>
        {properties.map((property) => (
          <PropertyCard
            key={property.id}
            property={property}
            isFavorite={favorites.has(property.id)}
            onToggleFavorite={() => handleToggleFavorite(property.id)}
            isLoading={loadingFavorites.has(property.id)}
          />
        ))}
      </div>
    </div>
  );
}

