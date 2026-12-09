"use client";

import type { EnquiryRecord } from "../../../lib/enquiries";
import {
  PageHeading,
  Pagination,
  Panel,
  usePaged,
} from "./ui";

function formatDate(value: string) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function AdminEnquiries({
  enquiries,
}: {
  enquiries: EnquiryRecord[];
}) {
  const { page, pageCount, paged, setPage, total } = usePaged(enquiries);

  return (
    <div>
      <PageHeading
        title="Enquiries"
        description="Messages submitted through the contact page and quote popup."
        meta={`${total} enquiries`}
      />

      <Panel className="p-0 sm:p-0">
        <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">
          <h2 className="font-heading text-[17px] text-white">Inbox</h2>
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/30">
            Latest first
          </span>
        </div>

        {total === 0 ? (
          <p className="px-5 py-10 text-center text-[13px] text-white/40">
            No enquiries saved yet. They appear here once MongoDB is connected
            and someone submits the contact form.
          </p>
        ) : (
          <ul className="divide-y divide-white/[0.06]">
            {paged.map((item, index) => (
              <li
                key={`${item.email}-${item.createdAt}-${index}`}
                className="px-5 py-5 transition-colors hover:bg-white/[0.02]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[14px] text-white">{item.name}</p>
                  <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-white/30">
                    {formatDate(item.createdAt)}
                  </p>
                </div>
                <p className="mt-1 font-mono text-[10px] text-white/40">
                  <a
                    href={`mailto:${item.email}`}
                    className="transition-colors hover:text-accent"
                  >
                    {item.email}
                  </a>
                  {" · "}
                  <a
                    href={`tel:${item.phone}`}
                    className="transition-colors hover:text-accent"
                  >
                    {item.phone}
                  </a>
                  {item.interest ? ` · ${item.interest}` : ""}
                </p>
                <p className="mt-3 max-w-[780px] whitespace-pre-line text-[13px] leading-[1.7] text-white/55">
                  {item.message}
                </p>
              </li>
            ))}
          </ul>
        )}

        <div className="px-5 pb-5">
          <Pagination page={page} pageCount={pageCount} onChange={setPage} />
        </div>
      </Panel>
    </div>
  );
}
