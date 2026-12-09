import AdminProducts from "../../../components/admin/AdminProducts";
import { getCategories } from "../../../../lib/catalog";

export default async function AdminProductsPage() {
  const categories = await getCategories();
  return <AdminProducts categories={categories} />;
}
