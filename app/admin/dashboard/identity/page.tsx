import AdminIdentity from "../../../components/admin/AdminIdentity";
import { getSiteIdentity } from "../../../../lib/site-identity";

export default async function AdminIdentityPage() {
  const identity = await getSiteIdentity();
  return <AdminIdentity identity={identity} />;
}
