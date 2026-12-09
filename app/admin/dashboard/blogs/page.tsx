import AdminBlogs from "../../../components/admin/AdminBlogs";
import { getPostsForAdmin } from "../../../../lib/posts";

export default async function AdminBlogsPage() {
  const posts = await getPostsForAdmin();
  return <AdminBlogs posts={posts} />;
}
