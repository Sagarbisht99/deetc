import AdminFaqs from "../../../components/admin/AdminFaqs";
import { getFaqs } from "../../../../lib/faqs";

export default async function AdminFaqsPage() {
  const faqs = await getFaqs();
  return <AdminFaqs faqs={faqs} />;
}
