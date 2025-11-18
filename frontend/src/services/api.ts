import type { Property, ApiResponse } from "@/types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export async function fetchProperties(): Promise<Property[]> {
  const response = await fetch(`${API_BASE_URL}/api/properties`);
  if (!response.ok) {
    throw new Error(`Failed to fetch properties: ${response.statusText}`);
  }
  const result: ApiResponse<Property[]> = await response.json();
  return result.data;
}

export async function fetchUserFavorites(userId: string): Promise<string[]> {
  const response = await fetch(`${API_BASE_URL}/api/users/${encodeURIComponent(userId)}/favorites`);
  if (!response.ok) {
    throw new Error(`Failed to fetch favorites: ${response.statusText}`);
  }
  const result: ApiResponse<string[]> = await response.json();
  return result.data;
}

export async function toggleFavorite(
  userId: string,
  propertyId: string,
  isFavorite: boolean
): Promise<string[]> {
  const response = await fetch(`${API_BASE_URL}/api/users/${encodeURIComponent(userId)}/favorites`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ propertyId, isFavorite }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: response.statusText }));
    throw new Error(error.message || `Failed to toggle favorite: ${response.statusText}`);
  }

  const result: ApiResponse<string[]> = await response.json();
  return result.data;
}

