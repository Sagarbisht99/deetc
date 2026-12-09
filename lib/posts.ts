import { cacheLife, cacheTag } from "next/cache";
import { connection } from "next/server";
import { POSTS as SEED_POSTS, type Post } from "../app/data/posts";
import { getDb } from "./mongodb";

type StoredPost = Post & { _id?: string };

function dateValue(value: string) {
  const match = value.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})$/);
  if (!match) return 0;
  const year = Number(match[3]) < 100 ? 2000 + Number(match[3]) : Number(match[3]);
  return Date.UTC(year, Number(match[1]) - 1, Number(match[2]));
}

export function sortPosts(posts: Post[]): Post[] {
  return [...posts].sort((a, b) => dateValue(b.date) - dateValue(a.date));
}

async function readPosts(): Promise<Post[]> {
  "use cache";
  cacheTag("posts");
  cacheLife("hours");

  const db = await getDb();
  if (!db) return sortPosts(SEED_POSTS);

  try {
    const docs = await db
      .collection<StoredPost>("posts")
      .find({})
      .toArray();
    if (!docs.length) return sortPosts(SEED_POSTS);

    return sortPosts(
      docs.map((doc) => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { _id, ...post } = doc;
        return post as Post;
      }),
    );
  } catch {
    return sortPosts(SEED_POSTS);
  }
}

async function readPostsFresh(): Promise<Post[]> {
  await connection();

  const db = await getDb();
  if (!db) return sortPosts(SEED_POSTS);

  try {
    const docs = await db.collection<StoredPost>("posts").find({}).toArray();
    if (!docs.length) return sortPosts(SEED_POSTS);

    return sortPosts(
      docs.map((doc) => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { _id, ...post } = doc;
        return post as Post;
      }),
    );
  } catch {
    return sortPosts(SEED_POSTS);
  }
}

export async function getPosts(): Promise<Post[]> {
  return readPosts();
}

export async function getPost(slug: string): Promise<Post | undefined> {
  const posts = await readPosts();
  return posts.find((post) => post.slug === slug);
}

export async function getPostsForAdmin(): Promise<Post[]> {
  return readPostsFresh();
}
