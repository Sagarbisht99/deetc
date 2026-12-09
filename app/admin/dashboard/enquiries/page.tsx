import AdminEnquiries from "../../../components/admin/AdminEnquiries";
import { getEnquiries } from "../../../../lib/enquiries";

export default async function AdminEnquiriesPage() {
  const enquiries = await getEnquiries();
  return <AdminEnquiries enquiries={enquiries} />;
}
