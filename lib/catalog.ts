import {
  CATEGORIES as SEED_CATEGORIES,
  type Category,
  type Product,
} from "../app/data/products";
import { cacheLife, cacheTag } from "next/cache";
import { getDb } from "./mongodb";

type StoredCategory = Category & { _id?: string; order?: number };

async function readCategories(): Promise<Category[]> {
  "use cache";
  cacheTag("catalog");
  cacheLife("hours");

  const db = await getDb();
  if (!db) return SEED_CATEGORIES;

  try {
    const docs = await db
      .collection<StoredCategory>("categories")
      .find({})
      .sort({ order: 1 })
      .toArray();
    if (!docs.length) return SEED_CATEGORIES;

    return docs.map((doc) => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { _id, order, ...category } = doc;
      return category as Category;
    });
  } catch {
    return SEED_CATEGORIES;
  }
}

export async function getCategories(): Promise<Category[]> {
  return readCategories();
}

export async function getCategory(slug: string): Promise<Category | undefined> {
  const categories = await readCategories();
  return categories.find((category) => category.slug === slug);
}

export async function getProduct(
  categorySlug: string,
  productSlug: string,
): Promise<{ category: Category; product: Product } | undefined> {
  const category = await getCategory(categorySlug);
  if (!category) return undefined;
  const product = category.products.find((item) => item.slug === productSlug);
  if (!product) return undefined;
  return { category, product };
}
