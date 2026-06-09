import { Router, type IRouter } from "express";
import { sql } from "drizzle-orm";
import { db, productsTable } from "@workspace/db";

const router: IRouter = Router();

const CATEGORY_META: Record<string, { name: string; icon: string }> = {
  mobiles: { name: "Mobiles", icon: "smartphone" },
  laptops: { name: "Laptops", icon: "laptop" },
  watches: { name: "Smartwatches", icon: "watch" },
  tablets: { name: "Tablets", icon: "tablet" },
  accessories: { name: "Accessories", icon: "headphones" },
};

router.get("/categories", async (req, res): Promise<void> => {
  const counts = await db
    .select({
      category: productsTable.category,
      count: sql<number>`count(*)::int`,
    })
    .from(productsTable)
    .groupBy(productsTable.category);

  const categories = counts.map((row) => {
    const meta = CATEGORY_META[row.category] ?? { name: row.category, icon: null };
    return {
      slug: row.category,
      name: meta.name,
      productCount: row.count,
      icon: meta.icon ?? null,
    };
  });

  const orderedSlugs = ["mobiles", "laptops", "watches", "tablets", "accessories"];
  categories.sort((a, b) => {
    const ai = orderedSlugs.indexOf(a.slug);
    const bi = orderedSlugs.indexOf(b.slug);
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
  });

  res.json(categories);
});

export default router;
