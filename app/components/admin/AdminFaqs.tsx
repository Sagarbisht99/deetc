"use client";

import { useState } from "react";
import type { Faq } from "../../data/faqs";
import { MiniIcon } from "../Icons";
import {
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

const slugify = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const iconButton =
  "flex h-8 w-8 items-center justify-center rounded-full border transition-colors";
const iconButtonNeutral = `${iconButton} border-white/10 text-white/50 hover:border-accent hover:text-accent`;
const iconButtonDanger = `${iconButton} border-red-400/15 text-red-300/60 hover:border-red-400/50 hover:text-red-300`;

export default function AdminFaqs({ faqs }: { faqs: (Faq & { _id?: string })[] }) {
  const { busy, notice, run } = useAdminAction();
  const [faq, setFaq] = useState({ question: "", answer: "" });
  const [editing, setEditing] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const { page, pageCount, paged, setPage, total } = usePaged(faqs);

  const openCreate = () => {
    setFaq({ question: "", answer: "" });
    setEditing(null);
    setOpen(true);
  };

  const openEdit = (item: Faq & { _id?: string }) => {
    setFaq({ question: item.question, answer: item.answer });
    setEditing(item._id || slugify(item.question));
    setOpen(true);
  };

  return (
    <div>
      <PageHeading
        title="FAQs"
        description="Questions shown in the home page FAQ accordion."
        meta={`${total} entries`}
        action={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-[12px] font-semibold text-[#0b1205] transition-colors hover:bg-accent-soft"
          >
            <MiniIcon name="plus" className="h-3.5 w-3.5" />
            Add FAQ
          </button>
        }
      />

      <Notice notice={notice} />

      <Panel className="p-0 sm:p-0">
        <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">
          <h2 className="font-heading text-[17px] text-white">All FAQs</h2>
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/30">
            {total} total
          </span>
        </div>

        <ul className="divide-y divide-white/[0.06]">
          {paged.map((item) => (
            <li
              key={item._id || item.question}
              className="flex flex-wrap items-center gap-4 px-5 py-4 transition-colors hover:bg-white/[0.02]"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13.5px] text-white">{item.question}</p>
                <p className="mt-1 line-clamp-1 text-[11.5px] text-white/35">
                  {item.answer}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => openEdit(item)}
                  aria-label={`Edit ${item.question}`}
                  title="Edit"
                  className={iconButtonNeutral}
                >
                  <MiniIcon name="edit" className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!window.confirm("Delete this FAQ?")) return;
                    run(
                      () =>
                        adminCall("/api/admin/faqs", "DELETE", {
                          id: item._id || slugify(item.question),
                        }),
                      "FAQ deleted.",
                    );
                  }}
                  aria-label={`Delete ${item.question}`}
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
              No FAQs yet.
            </li>
          ) : null}
        </ul>

        <div className="px-5 pb-5">
          <Pagination page={page} pageCount={pageCount} onChange={setPage} />
        </div>
      </Panel>

      <Modal
        open={open}
        title={editing ? "Edit FAQ" : "Add FAQ"}
        description="Shown in the FAQ accordion on the home page."
        onClose={() => setOpen(false)}
      >
        <div className="grid gap-4">
          <div>
            <label className={labelClass}>Question</label>
            <input
              className={inputClass}
              value={faq.question}
              onChange={(event) => setFaq({ ...faq, question: event.target.value })}
            />
          </div>
          <div>
            <label className={labelClass}>Answer</label>
            <textarea
              rows={4}
              className={inputClass}
              value={faq.answer}
              onChange={(event) => setFaq({ ...faq, answer: event.target.value })}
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
                    "/api/admin/faqs",
                    editing ? "PUT" : "POST",
                    editing ? { id: editing, ...faq } : faq,
                  ),
                "FAQ saved.",
              );
              if (ok) setOpen(false);
            }}
            className="rounded-full bg-accent px-5 py-2.5 text-[12px] font-semibold text-[#0b1205] transition-colors hover:bg-accent-soft disabled:opacity-60"
          >
            {busy ? "Saving…" : editing ? "Update FAQ" : "Add FAQ"}
          </button>
        </div>
      </Modal>
    </div>
  );
}
