import { Router, type IRouter } from "express";
import { ilike, and, gte, lte, or, sql, desc } from "drizzle-orm";
import { db, productsTable } from "@workspace/db";
import { SearchProductsQueryParams } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/search", async (req, res): Promise<void> => {
  const parsed = SearchProductsQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const { q, category, minPrice, maxPrice, sort, limit = 20, offset = 0 } = parsed.data;

  const conditions = [
    or(
      ilike(productsTable.name, `%${q}%`),
      ilike(productsTable.brand, `%${q}%`),
      ilike(productsTable.category, `%${q}%`),
    ),
  ];
  if (category) conditions.push(sql`${productsTable.category} = ${category}`);
  if (minPrice != null) conditions.push(gte(sql`${productsTable.price}::numeric`, minPrice));
  if (maxPrice != null) conditions.push(lte(sql`${productsTable.price}::numeric`, maxPrice));

  let orderByClause;
  switch (sort) {
    case "price_asc": orderByClause = sql`${productsTable.price}::numeric ASC`; break;
    case "price_desc": orderByClause = sql`${productsTable.price}::numeric DESC`; break;
    case "rating_desc": orderByClause = desc(sql`${productsTable.rating}::numeric`); break;
    default: orderByClause = desc(productsTable.isFeatured); break;
  }

  const whereClause = and(...conditions);

  const [products, countResult] = await Promise.all([
    db.select().from(productsTable).where(whereClause).orderBy(orderByClause).limit(limit ?? 20).offset(offset ?? 0),
    db.select({ count: sql<number>`count(*)::int` }).from(productsTable).where(whereClause),
  ]);

  res.json({
    products: products.map((p) => ({
      ...p,
      price: Number(p.price),
      rating: Number(p.rating),
      createdAt: p.createdAt.toISOString(),
    })),
    total: countResult[0]?.count ?? 0,
  });
});

export default router;
