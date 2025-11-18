"use client";

import { useState, useEffect } from "react";
import { fetchProperties } from "@/services/api";
import type { Property } from "@/types";
import UserSelector from "@/components/UserSelector";
import PropertyList from "@/components/PropertyList";
import styles from "./page.module.css";

export default function Home() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [selectedUserId, setSelectedUserId] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProperties = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchProperties();
        setProperties(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load properties");
        console.error("Error loading properties:", err);
      } finally {
        setIsLoading(false);
      }
    };

    loadProperties();
  }, []);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>🏠 Real Estate Favorites</h1>
        <p className={styles.subtitle}>Browse and save your favorite properties</p>
      </header>

      <main className={styles.main}>
        <UserSelector
          selectedUserId={selectedUserId}
          onUserChange={setSelectedUserId}
        />

        {error && (
          <div className={styles.errorBanner}>
            <p>⚠️ {error}</p>
            <button onClick={() => setError(null)} className={styles.dismissBtn}>
              ×
            </button>
          </div>
        )}

        {isLoading ? (
          <div className={styles.loadingContainer}>
            <div className={styles.spinner}></div>
            <p>Loading properties...</p>
          </div>
        ) : !selectedUserId ? (
          <div className={styles.placeholder}>
            <p>👆 Please select a user above to start browsing properties</p>
          </div>
        ) : (
          <PropertyList properties={properties} userId={selectedUserId} />
        )}
      </main>
    </div>
  );
}
