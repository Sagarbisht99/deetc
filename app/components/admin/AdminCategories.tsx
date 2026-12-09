"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Category } from "../../data/products";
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

const EMPTY: Partial<Category> = { iconKey: "scientific", products: [] };

const ICON_OPTIONS = [
  { value: "scientific", label: "Scientific" },
  { value: "energy", label: "Energy" },
  { value: "forensic", label: "Forensic" },
  { value: "smart", label: "Smart" },
  { value: "chip", label: "Semiconductor" },
  { value: "materials", label: "Materials" },
  { value: "automation", label: "Automation" },
];

const iconButton =
  "flex h-8 w-8 items-center justify-center rounded-full border transition-colors";
const iconButtonNeutral = `${iconButton} border-white/10 text-white/50 hover:border-accent hover:text-accent`;
const iconButtonDanger = `${iconButton} border-red-400/15 text-red-300/60 hover:border-red-400/50 hover:text-red-300`;

export default function AdminCategories({ categories }: { categories: Category[] }) {
  const { busy, notice, run } = useAdminAction();
  const [category, setCategory] = useState<Partial<Category>>(EMPTY);
  const [editing, setEditing] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const { page, pageCount, paged, setPage, total } = usePaged(categories);

  const openCreate = () => {
    setEditing(null);
    setCategory(EMPTY);
    setOpen(true);
  };

  const openEdit = (item: Category) => {
    setEditing(item.slug);
    setCategory(item);
    setOpen(true);
  };

  return (
    <div>
      <PageHeading
        title="Categories"
        description="Practice areas shown across the catalogue, header dropdown and footer."
        meta={`${total} categories`}
        action={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-[12px] font-semibold text-[#0b1205] transition-colors hover:bg-accent-soft"
          >
            <MiniIcon name="plus" className="h-3.5 w-3.5" />
            Add category
          </button>
        }
      />

      <Notice notice={notice} />

      <Panel className="p-0 sm:p-0">
        <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">
          <h2 className="font-heading text-[17px] text-white">All categories</h2>
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/30">
            {total} total
          </span>
        </div>

        <ul className="divide-y divide-white/[0.06]">
          {paged.map((item) => (
            <li
              key={item.slug}
              className="flex flex-wrap items-center gap-4 px-5 py-4 transition-colors hover:bg-white/[0.02]"
            >
              {item.image ? (
                <Image
                  src={item.image}
                  alt=""
                  width={80}
                  height={80}
                  className="h-11 w-11 shrink-0 rounded-lg border border-white/10 object-cover"
                />
              ) : (
                <span className="h-11 w-11 shrink-0 rounded-lg border border-white/10 bg-white/[0.03]" />
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13.5px] text-white">{item.name}</p>
                <p className="mt-1 truncate font-mono text-[9px] uppercase tracking-[0.1em] text-white/30">
                  {item.slug} · {item.products.length} products
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <Link
                  href={`/products/${item.slug}`}
                  target="_blank"
                  aria-label={`View ${item.name}`}
                  title="View"
                  className={iconButtonNeutral}
                >
                  <MiniIcon name="eye" className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => openEdit(item)}
                  aria-label={`Edit ${item.name}`}
                  title="Edit"
                  className={iconButtonNeutral}
                >
                  <MiniIcon name="edit" className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!window.confirm(`Delete "${item.name}"?`)) return;
                    run(
                      () =>
                        adminCall("/api/admin/categories", "DELETE", {
                          slug: item.slug,
                        }),
                      "Category deleted.",
                    );
                  }}
                  aria-label={`Delete ${item.name}`}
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
              No categories yet.
            </li>
          ) : null}
        </ul>

        <div className="px-5 pb-5">
          <Pagination page={page} pageCount={pageCount} onChange={setPage} />
        </div>
      </Panel>

      <Modal
        open={open}
        title={editing ? "Edit category" : "Add category"}
        description="Catalogue details for this practice area."
        onClose={() => setOpen(false)}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {(
            [
              ["slug", "Slug"],
              ["name", "Full name"],
              ["shortName", "Short name"],
              ["code", "Code"],
            ] as const
          ).map(([key, label]) => (
            <div key={key}>
              <label className={labelClass}>{label}</label>
              <input
                className={inputClass}
                value={String(category[key] ?? "")}
                onChange={(event) =>
                  setCategory({ ...category, [key]: event.target.value })
                }
              />
            </div>
          ))}

          <div>
            <label className={labelClass}>Icon</label>
            <select
              className={inputClass}
              value={String(category.iconKey ?? "scientific")}
              onChange={(event) =>
                setCategory({
                  ...category,
                  iconKey: event.target.value as Category["iconKey"],
                })
              }
            >
              {ICON_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <ImageField
            label="Category image"
            value={String(category.image || "")}
            onChange={(value) => setCategory({ ...category, image: value })}
          />

          <div className="sm:col-span-2">
            <label className={labelClass}>Tagline</label>
            <input
              className={inputClass}
              value={category.tagline || ""}
              onChange={(event) =>
                setCategory({ ...category, tagline: event.target.value })
              }
            />
          </div>

          <div className="sm:col-span-2">
            <label className={labelClass}>Description</label>
            <textarea
              rows={3}
              className={inputClass}
              value={category.description || ""}
              onChange={(event) =>
                setCategory({ ...category, description: event.target.value })
              }
            />
          </div>

          <div className="sm:col-span-2">
            <label className={labelClass}>Highlights (one per line)</label>
            <textarea
              rows={3}
              className={inputClass}
              value={(category.highlights || []).join("\n")}
              onChange={(event) =>
                setCategory({
                  ...category,
                  highlights: event.target.value.split("\n").filter(Boolean),
                })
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
              const ok = await run(
                () =>
                  adminCall(
                    "/api/admin/categories",
                    editing ? "PUT" : "POST",
                    category,
                  ),
                "Category saved.",
              );
              if (ok) setOpen(false);
            }}
            className="rounded-full bg-accent px-5 py-2.5 text-[12px] font-semibold text-[#0b1205] transition-colors hover:bg-accent-soft disabled:opacity-60"
          >
            {busy ? "Saving…" : editing ? "Update category" : "Add category"}
          </button>
        </div>
      </Modal>
    </div>
  );
}
