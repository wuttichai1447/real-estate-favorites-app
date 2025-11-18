import { describe, expect, it, beforeEach } from "vitest";
import { favoritesStore } from "./favoritesStore";

describe("favoritesStore", () => {
  beforeEach(() => {
    favoritesStore.reset();
  });

  it("returns empty list for new user", () => {
    expect(favoritesStore.getFavorites("new-user")).toEqual([]);
  });

  it("adds favorite when toggled on", () => {
    const favorites = favoritesStore.setFavorite("user-1", "prop-1", true);
    expect(favorites).toEqual(["prop-1"]);
    expect(favoritesStore.getFavorites("user-1")).toEqual(["prop-1"]);
  });

  it("removes favorite when toggled off", () => {
    favoritesStore.setFavorite("user-1", "prop-1", true);
    const favorites = favoritesStore.setFavorite("user-1", "prop-1", false);
    expect(favorites).toEqual([]);
  });
});

