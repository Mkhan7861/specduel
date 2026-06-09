import { Router, type IRouter } from "express";
import { eq, ilike, and, gte, lte, desc, asc, inArray, sql } from "drizzle-orm";
import { db, productsTable } from "@workspace/db";
import {
  ListProductsQueryParams,
  CreateProductBody,
  GetProductParams,
  UpdateProductParams,
  UpdateProductBody,
  DeleteProductParams,
  TrackClickParams,
  TrackClickBody,
  GetFeaturedDealsQueryParams,
  GetProductsForCompareQueryParams,
  SearchProductsQueryParams,
} from "@workspace/api-zod";
import { logger } from "../lib/logger";

const router: IRouter = Router();

function buildProductFilters(params: {
  category?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
}) {
  const conditions = [];
  if (params.category) conditions.push(eq(productsTable.category, params.category));
  if (params.brand) conditions.push(ilike(productsTable.brand, params.brand));
  if (params.minPrice != null) conditions.push(gte(sql`${productsTable.price}::numeric`, params.minPrice));
  if (params.maxPrice != null) conditions.push(lte(sql`${productsTable.price}::numeric`, params.maxPrice));
  if (params.minRating != null) conditions.push(gte(sql`${productsTable.rating}::numeric`, params.minRating));
  return conditions;
}

function buildSortOrder(sort?: string) {
  switch (sort) {
    case "price_asc": return asc(sql`${productsTable.price}::numeric`);
    case "price_desc": return desc(sql`${productsTable.price}::numeric`);
    case "rating_desc": return desc(sql`${productsTable.rating}::numeric`);
    case "newest": return desc(productsTable.createdAt);
    default: return desc(productsTable.isFeatured);
  }
}

function serializeProduct(p: typeof productsTable.$inferSelect) {
  return {
    ...p,
    price: Number(p.price),
    rating: Number(p.rating),
    createdAt: p.createdAt.toISOString(),
  };
}

router.get("/products/featured/deals", async (req, res): Promise<void> => {
  const parsed = GetFeaturedDealsQueryParams.safeParse(req.query);
  const limit = parsed.success ? (parsed.data.limit ?? 8) : 8;
  const products = await db.select().from(productsTable)
    .where(eq(productsTable.isFeatured, true))
    .orderBy(desc(productsTable.createdAt))
    .limit(limit);
  res.json(products.map(serializeProduct));
});

router.get("/products/compare/batch", async (req, res): Promise<void> => {
  const parsed = GetProductsForCompareQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const ids = parsed.data.ids.split(",").map(Number).filter((n) => !isNaN(n));
  if (ids.length === 0) {
    res.json([]);
    return;
  }
  const products = await db.select().from(productsTable).where(inArray(productsTable.id, ids));
  res.json(products.map(serializeProduct));
});

router.get("/products", async (req, res): Promise<void> => {
  const parsed = ListProductsQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const { category, brand, minPrice, maxPrice, minRating, sort, limit = 20, offset = 0, featured } = parsed.data;

  const conditions = buildProductFilters({ category, brand, minPrice, maxPrice, minRating });
  if (featured) conditions.push(eq(productsTable.isFeatured, true));

  const whereClause = conditions.length > 0 ? and(...conditions) : undefined;
  const sortOrder = buildSortOrder(sort);

  const [products, countResult] = await Promise.all([
    db.select().from(productsTable)
      .where(whereClause)
      .orderBy(sortOrder)
      .limit(limit ?? 20)
      .offset(offset ?? 0),
    db.select({ count: sql<number>`count(*)::int` }).from(productsTable).where(whereClause),
  ]);

  res.json({ products: products.map(serializeProduct), total: countResult[0]?.count ?? 0 });
});

router.post("/products", async (req, res): Promise<void> => {
  const parsed = CreateProductBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [product] = await db.insert(productsTable).values({
    ...parsed.data,
    price: String(parsed.data.price),
    rating: String(parsed.data.rating ?? 4.0),
    specs: parsed.data.specs ?? {},
  }).returning();
  res.status(201).json(serializeProduct(product));
});

router.get("/products/:id", async (req, res): Promise<void> => {
  const params = GetProductParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [product] = await db.select().from(productsTable).where(eq(productsTable.id, params.data.id));
  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }
  res.json(serializeProduct(product));
});

router.patch("/products/:id", async (req, res): Promise<void> => {
  const params = UpdateProductParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = UpdateProductBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const updateData: Record<string, unknown> = { ...parsed.data };
  if (parsed.data.price != null) updateData.price = String(parsed.data.price);
  if (parsed.data.rating != null) updateData.rating = String(parsed.data.rating);

  const [product] = await db.update(productsTable).set(updateData).where(eq(productsTable.id, params.data.id)).returning();
  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }
  res.json(serializeProduct(product));
});

router.delete("/products/:id", async (req, res): Promise<void> => {
  const params = DeleteProductParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [product] = await db.delete(productsTable).where(eq(productsTable.id, params.data.id)).returning();
  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }
  res.sendStatus(204);
});

router.post("/products/:id/click", async (req, res): Promise<void> => {
  const params = TrackClickParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = TrackClickBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [product] = await db.update(productsTable)
    .set({ clickCount: sql`${productsTable.clickCount} + 1` })
    .where(eq(productsTable.id, params.data.id))
    .returning();
  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }
  res.json({ clickCount: product.clickCount });
});

export default router;
