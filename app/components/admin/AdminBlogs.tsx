"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Post } from "../../data/posts";
import { MiniIcon } from "../Icons";
import {
  ImageField,
  Modal,
  Notice,
  PageHeading,
  Pagination,
  Panel,
  adminCall,
  inputClass,
  labelClass,
  useAdminAction,
  usePaged,
} from "./ui";

type Draft = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  readTime: string;
  image: string;
  body: string;
  highlights: string;
};

const EMPTY: Draft = {
  slug: "",
  title: "",
  description: "",
  date: "",
  category: "",
  readTime: "5 min read",
  image: "",
  body: "",
  highlights: "",
};

const iconButton =
  "flex h-8 w-8 items-center justify-center rounded-full border transition-colors";
const iconButtonNeutral = `${iconButton} border-white/10 text-white/50 hover:border-accent hover:text-accent`;
const iconButtonDanger = `${iconButton} border-red-400/15 text-red-300/60 hover:border-red-400/50 hover:text-red-300`;

export default function AdminBlogs({ posts }: { posts: Post[] }) {
  const { busy, notice, run } = useAdminAction();
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [editing, setEditing] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const { page, pageCount, paged, setPage, total } = usePaged(posts);

  const openCreate = () => {
    setDraft(EMPTY);
    setEditing(null);
    setOpen(true);
  };

  const openEdit = (post: Post) => {
    setDraft({
      slug: post.slug,
      title: post.title,
      description: post.description,
      date: post.date,
      category: post.category,
      readTime: post.readTime,
      image: post.image,
      body: post.body.join("\n\n"),
      highlights: post.highlights.join("\n"),
    });
    setEditing(post.slug);
    setOpen(true);
  };

  return (
    <div>
      <PageHeading
        title="Blogs"
        description="Articles shown on the blog index, home carousel and sitemap."
        meta={`${total} posts`}
        action={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-[12px] font-semibold text-[#0b1205] transition-colors hover:bg-accent-soft"
          >
            <MiniIcon name="plus" className="h-3.5 w-3.5" />
            Add blog
          </button>
        }
      />

      <Notice notice={notice} />

      <Panel className="p-0 sm:p-0">
        <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">
          <h2 className="font-heading text-[17px] text-white">All posts</h2>
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/30">
            {total} total
          </span>
        </div>

        <ul className="divide-y divide-white/[0.06]">
          {paged.map((post) => (
            <li
              key={post.slug}
              className="flex flex-wrap items-center gap-4 px-5 py-4 transition-colors hover:bg-white/[0.02]"
            >
              {post.image ? (
                <Image
                  src={post.image}
                  alt=""
                  width={80}
                  height={80}
                  className="h-11 w-11 shrink-0 rounded-lg border border-white/10 object-cover"
                />
              ) : (
                <span className="h-11 w-11 shrink-0 rounded-lg border border-white/10 bg-white/[0.03]" />
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13.5px] text-white">{post.title}</p>
                <p className="mt-1 truncate font-mono text-[9px] uppercase tracking-[0.1em] text-white/30">
                  {post.date} · {post.category} · {post.readTime}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <Link
                  href={`/blog/${post.slug}`}
                  target="_blank"
                  aria-label={`View ${post.title}`}
                  title="View"
                  className={iconButtonNeutral}
                >
                  <MiniIcon name="eye" className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => openEdit(post)}
                  aria-label={`Edit ${post.title}`}
                  title="Edit"
                  className={iconButtonNeutral}
                >
                  <MiniIcon name="edit" className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!window.confirm(`Delete "${post.title}"?`)) return;
                    run(
                      () =>
                        adminCall("/api/admin/posts", "DELETE", {
                          slug: post.slug,
                        }),
                      "Blog post deleted.",
                    );
                  }}
                  aria-label={`Delete ${post.title}`}
                  title="Delete"
                  className={iconButtonDanger}
                >
                  <MiniIcon name="trash" className="h-3.5 w-3.5" />
                </button>
              </div>
            </li>
          ))}
          {paged.length === 0 ? (
            <li className="px-5 py-8 text-center text-[13px] text-white/40">
              No blog posts yet.
            </li>
          ) : null}
        </ul>

        <div className="px-5 pb-5">
          <Pagination page={page} pageCount={pageCount} onChange={setPage} />
        </div>
      </Panel>

      <Modal
        open={open}
        title={editing ? "Edit blog post" : "Add blog post"}
        description="Content shown on the public blog and home carousel."
        onClose={() => setOpen(false)}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className={labelClass}>Title</label>
            <input
              className={inputClass}
              value={draft.title}
              onChange={(event) =>
                setDraft({ ...draft, title: event.target.value })
              }
            />
          </div>

          <div>
            <label className={labelClass}>Slug</label>
            <input
              className={inputClass}
              value={draft.slug}
              onChange={(event) => setDraft({ ...draft, slug: event.target.value })}
            />
          </div>
          <div>
            <label className={labelClass}>Date (MM/DD/YY)</label>
            <input
              className={inputClass}
              value={draft.date}
              placeholder="12/08/26"
              onChange={(event) => setDraft({ ...draft, date: event.target.value })}
            />
          </div>
          <div>
            <label className={labelClass}>Category</label>
            <input
              className={inputClass}
              value={draft.category}
              onChange={(event) =>
                setDraft({ ...draft, category: event.target.value })
              }
            />
          </div>
          <div>
            <label className={labelClass}>Read time</label>
            <input
              className={inputClass}
              value={draft.readTime}
              onChange={(event) =>
                setDraft({ ...draft, readTime: event.target.value })
              }
            />
          </div>

          <ImageField
            label="Cover image"
            value={draft.image}
            onChange={(value) => setDraft({ ...draft, image: value })}
          />

          <div className="sm:col-span-2">
            <label className={labelClass}>Description</label>
            <textarea
              rows={2}
              className={inputClass}
              value={draft.description}
              onChange={(event) =>
                setDraft({ ...draft, description: event.target.value })
              }
            />
          </div>

          <div className="sm:col-span-2">
            <label className={labelClass}>Body (blank line between paragraphs)</label>
            <textarea
              rows={6}
              className={inputClass}
              value={draft.body}
              onChange={(event) => setDraft({ ...draft, body: event.target.value })}
            />
          </div>

          <div className="sm:col-span-2">
            <label className={labelClass}>Highlights (one per line)</label>
            <textarea
              rows={3}
              className={inputClass}
              value={draft.highlights}
              onChange={(event) =>
                setDraft({ ...draft, highlights: event.target.value })
              }
            />
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2 border-t border-white/[0.07] pt-4">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-full border border-white/15 px-4 py-2.5 text-[12px] text-white/60 transition-colors hover:border-white/30 hover:text-white"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={async () => {
              const payload = {
                ...draft,
                slug: draft.slug || draft.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
                body: draft.body
                  .split(/\n\s*\n/)
                  .map((paragraph) => paragraph.trim())
                  .filter(Boolean),
                highlights: draft.highlights
                  .split("\n")
                  .map((item) => item.trim())
                  .filter(Boolean),
              };

              const ok = await run(
                () =>
                  adminCall(
                    "/api/admin/posts",
                    editing ? "PUT" : "POST",
                    editing ? { originalSlug: editing, post: payload } : payload,
                  ),
                "Blog post saved.",
              );
              if (ok) setOpen(false);
            }}
            className="rounded-full bg-accent px-5 py-2.5 text-[12px] font-semibold text-[#0b1205] transition-colors hover:bg-accent-soft disabled:opacity-60"
          >
            {busy ? "Saving…" : editing ? "Update post" : "Add post"}
          </button>
        </div>
      </Modal>
    </div>
  );
}
