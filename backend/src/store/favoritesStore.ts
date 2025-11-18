type FavoriteMap = Map<string, Set<string>>;

class FavoritesStore {
  private store: FavoriteMap = new Map();

  getFavorites(userId: string): string[] {
    return Array.from(this.store.get(userId) ?? []);
  }

  setFavorite(userId: string, propertyId: string, isFavorite: boolean): string[] {
    if (!this.store.has(userId)) {
      this.store.set(userId, new Set());
    }

    const favorites = this.store.get(userId)!;
    if (isFavorite) {
      favorites.add(propertyId);
    } else {
      favorites.delete(propertyId);
    }

    return Array.from(favorites);
  }

  reset(): void {
    this.store.clear();
  }
}

export const favoritesStore = new FavoritesStore();

