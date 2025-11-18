import cors from "cors";
import express, { Request, Response } from "express";
import { properties } from "./data/properties";
import { favoritesStore } from "./store/favoritesStore";

const app = express();
const PORT = process.env.PORT ?? 4000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req: Request, res: Response) => {
  res.json({ status: "ok" });
});

app.get("/api/properties", (_req: Request, res: Response) => {
  res.json({ data: properties });
});

app.get("/api/users/:userId/favorites", (req: Request, res: Response) => {
  const userId = req.params.userId?.trim();
  if (!userId) {
    return res.status(400).json({ message: "userId is required" });
  }

  const favorites = favoritesStore.getFavorites(userId);
  return res.json({ data: favorites });
});

app.post("/api/users/:userId/favorites", (req: Request, res: Response) => {
  const userId = req.params.userId?.trim();
  if (!userId) {
    return res.status(400).json({ message: "userId is required" });
  }

  const { propertyId, isFavorite } = req.body ?? {};
  if (typeof propertyId !== "string" || propertyId.trim() === "") {
    return res.status(400).json({ message: "propertyId must be provided" });
  }
  if (typeof isFavorite !== "boolean") {
    return res.status(400).json({ message: "isFavorite must be boolean" });
  }

  const propertyExists = properties.some((property) => property.id === propertyId);
  if (!propertyExists) {
    return res.status(404).json({ message: "Property not found" });
  }

  const favorites = favoritesStore.setFavorite(userId, propertyId, isFavorite);
  return res.json({ data: favorites });
});

app.use((err: Error, _req: Request, res: Response, _next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ message: "Unexpected server error" });
});

app.listen(PORT, () => {
  console.log(`Backend server listening on http://localhost:${PORT}`);
});

