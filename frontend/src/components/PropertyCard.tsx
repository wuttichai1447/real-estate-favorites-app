"use client";

import Image from "next/image";
import { useState } from "react";
import type { Property } from "@/types";
import styles from "./PropertyCard.module.css";

interface PropertyCardProps {
  property: Property;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  isLoading?: boolean;
}

export default function PropertyCard({
  property,
  isFavorite,
  onToggleFavorite,
  isLoading = false,
}: PropertyCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        {imageError ? (
          <div className={styles.placeholderImage}>
            <span>No Image</span>
          </div>
        ) : (
          <Image
            src={property.imageUrl}
            alt={property.title}
            fill
            className={styles.image}
            onError={() => setImageError(true)}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        )}
        <button
          className={`${styles.favoriteButton} ${isFavorite ? styles.favoriteActive : ""}`}
          onClick={onToggleFavorite}
          disabled={isLoading}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill={isFavorite ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{property.title}</h3>
        <p className={styles.location}>{property.location}</p>
        <div className={styles.details}>
          <span>{property.beds} beds</span>
          <span>{property.baths} baths</span>
          <span>{property.area} m²</span>
        </div>
        <p className={styles.price}>{property.price}</p>
      </div>
    </div>
  );
}

