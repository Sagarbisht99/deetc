import HeaderClient, { type NavCategory } from "./HeaderClient";
import { getCategories } from "../../lib/catalog";
import { getSiteIdentity } from "../../lib/site-identity";

export default async function Header() {
  const [identity, categories] = await Promise.all([
    getSiteIdentity(),
    getCategories(),
  ]);

  const navCategories: NavCategory[] = categories.map((category) => ({
    slug: category.slug,
    shortName: category.shortName,
    iconKey: category.iconKey,
    productCount: category.products.length,
  }));

  return <HeaderClient identity={identity} categories={navCategories} />;
}
