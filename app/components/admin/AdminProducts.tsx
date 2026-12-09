"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Category, Product } from "../../data/products";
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

type FlatProduct = Product & { categorySlug: string; categoryName: string };

const slugify = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const iconButton =
  "flex h-8 w-8 items-center justify-center rounded-full border transition-colors";
const iconButtonNeutral = `${iconButton} border-white/10 text-white/50 hover:border-accent hover:text-accent`;
const iconButtonDanger = `${iconButton} border-red-400/15 text-red-300/60 hover:border-red-400/50 hover:text-red-300`;

export default function AdminProducts({ categories }: { categories: Category[] }) {
  const { busy, notice, run } = useAdminAction();
  const [product, setProduct] = useState<Partial<Product>>({});
  const [productCategory, setProductCategory] = useState(categories[0]?.slug || "");
  const [editing, setEditing] = useState(false);
  const [open, setOpen] = useState(false);

  const flat: FlatProduct[] = categories.flatMap((category) =>
    category.products.map((item) => ({
      ...item,
      categorySlug: category.slug,
      categoryName: category.shortName,
    })),
  );

  const { page, pageCount, paged, setPage, total } = usePaged(flat);

  const openCreate = () => {
    setProduct({});
    setProductCategory(categories[0]?.slug || "");
    setEditing(false);
    setOpen(true);
  };

  const openEdit = (item: FlatProduct) => {
    const { categorySlug, categoryName, ...rest } = item;
    void categoryName;
    setProductCategory(categorySlug);
    setProduct(rest);
    setEditing(true);
    setOpen(true);
  };

  return (
    <div>
      <PageHeading
        title="Products"
        description="Every product line across the catalogue. Images can be uploaded to ImageKit."
        meta={`${total} products`}
        action={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-[12px] font-semibold text-[#0b1205] transition-colors hover:bg-accent-soft"
          >
            <MiniIcon name="plus" className="h-3.5 w-3.5" />
            Add product
          </button>
        }
      />

      <Notice notice={notice} />

      <Panel className="p-0 sm:p-0">
        <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">
          <h2 className="font-heading text-[17px] text-white">All products</h2>
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/30">
            {total} total
          </span>
        </div>

        <ul className="divide-y divide-white/[0.06]">
          {paged.map((item) => (
            <li
              key={`${item.categorySlug}-${item.slug}`}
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
                  {item.categoryName} · {item.slug}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <Link
                  href={`/products/${item.categorySlug}/${item.slug}`}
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
                        adminCall("/api/admin/products", "DELETE", {
                          categorySlug: item.categorySlug,
                          slug: item.slug,
                        }),
                      "Product deleted.",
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
              No products yet.
            </li>
          ) : null}
        </ul>

        <div className="px-5 pb-5">
          <Pagination page={page} pageCount={pageCount} onChange={setPage} />
        </div>
      </Panel>

      <Modal
        open={open}
        title={editing ? "Edit product" : "Add product"}
        description="Product details and catalogue image."
        onClose={() => setOpen(false)}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className={labelClass}>Category</label>
            <select
              className={inputClass}
              value={productCategory}
              onChange={(event) => setProductCategory(event.target.value)}
            >
              {categories.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          {(
            [
              ["slug", "Slug"],
              ["name", "Name"],
            ] as const
          ).map(([key, label]) => (
            <div key={key}>
              <label className={labelClass}>{label}</label>
              <input
                className={inputClass}
                value={String(product[key] ?? "")}
                onChange={(event) =>
                  setProduct({ ...product, [key]: event.target.value })
                }
              />
            </div>
          ))}

          <ImageField
            label="Product image"
            value={String(product.image || "")}
            onChange={(value) => setProduct({ ...product, image: value })}
          />

          <div className="sm:col-span-2">
            <label className={labelClass}>Summary</label>
            <textarea
              rows={3}
              className={inputClass}
              value={product.summary || ""}
              onChange={(event) =>
                setProduct({ ...product, summary: event.target.value })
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
            disabled={busy || !productCategory}
            onClick={async () => {
              const ok = await run(
                () =>
                  adminCall("/api/admin/products", "POST", {
                    categorySlug: productCategory,
                    product: {
                      ...product,
                      slug: product.slug || slugify(product.name || ""),
                      image:
                        product.image ||
                        `/images/products/${product.slug || slugify(product.name || "")}.jpg`,
                    },
                  }),
                "Product saved.",
              );
              if (ok) setOpen(false);
            }}
            className="rounded-full bg-accent px-5 py-2.5 text-[12px] font-semibold text-[#0b1205] transition-colors hover:bg-accent-soft disabled:opacity-60"
          >
            {busy ? "Saving…" : editing ? "Update product" : "Add product"}
          </button>
        </div>
      </Modal>
    </div>
  );
}
