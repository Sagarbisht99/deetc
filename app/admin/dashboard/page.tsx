import AdminOverview from "../../components/admin/AdminOverview";
import { getCategories } from "../../../lib/catalog";
import { countEnquiries, getEnquiries } from "../../../lib/enquiries";
import { getFaqs } from "../../../lib/faqs";
import { getPosts } from "../../../lib/posts";

export default async function AdminOverviewPage() {
  const [categories, faqs, posts, enquiries, enquiryTotal] = await Promise.all([
    getCategories(),
    getFaqs(),
    getPosts(),
    getEnquiries(),
    countEnquiries(),
  ]);

  return (
    <AdminOverview
      categories={categories}
      faqCount={faqs.length}
      blogCount={posts.length}
      enquiries={enquiries}
      enquiryTotal={enquiryTotal}
    />
  );
}
