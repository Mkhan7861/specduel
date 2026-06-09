import { Router, type IRouter } from "express";
import { sql, desc } from "drizzle-orm";
import { db, productsTable } from "@workspace/db";

const router: IRouter = Router();

router.get("/stats/summary", async (req, res): Promise<void> => {
  const [productCount, categoryCount, clickSum, topProducts] = await Promise.all([
    db.select({ count: sql<number>`count(*)::int` }).from(productsTable),
    db.select({ count: sql<number>`count(distinct ${productsTable.category})::int` }).from(productsTable),
    db.select({ total: sql<number>`coalesce(sum(${productsTable.clickCount}), 0)::int` }).from(productsTable),
    db.select().from(productsTable).orderBy(desc(productsTable.clickCount)).limit(5),
  ]);

  res.json({
    totalProducts: productCount[0]?.count ?? 0,
    totalCategories: categoryCount[0]?.count ?? 0,
    totalClicks: clickSum[0]?.total ?? 0,
    topProducts: topProducts.map((p) => ({
      ...p,
      price: Number(p.price),
      rating: Number(p.rating),
      createdAt: p.createdAt.toISOString(),
    })),
  });
});

export default router;
