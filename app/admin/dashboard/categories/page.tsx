import AdminCategories from "../../../components/admin/AdminCategories";
import { getCategories } from "../../../../lib/catalog";

export default async function AdminCategoriesPage() {
  const categories = await getCategories();
  return <AdminCategories categories={categories} />;
}
