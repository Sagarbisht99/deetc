"use client";

import { useState } from "react";
import type { SiteIdentity } from "../../../lib/site-identity";
import {
  Notice,
  PageHeading,
  Panel,
  adminCall,
  inputClass,
  labelClass,
  useAdminAction,
} from "./ui";

const GROUPS: {
  title: string;
  description: string;
  fields: { key: keyof SiteIdentity; label: string; placeholder?: string; wide?: boolean }[];
}[] = [
  {
    title: "Brand",
    description: "Shown in the footer, legal copy and page metadata.",
    fields: [
      { key: "companyName", label: "Company name" },
      { key: "brand", label: "Brand" },
    ],
  },
  {
    title: "Contact",
    description: "Used by the header strip, footer, contact page and floating buttons.",
    fields: [
      { key: "phone", label: "Phone (display)" },
      { key: "phoneHref", label: "Phone link", placeholder: "tel:+91..." },
      { key: "whatsapp", label: "WhatsApp number", placeholder: "916394202297" },
      { key: "email", label: "Email" },
      { key: "hours", label: "Working hours", wide: true },
      { key: "address", label: "Address", wide: true },
    ],
  },
  {
    title: "Social",
    description: "Leave a field empty to hide that icon.",
    fields: [
      { key: "linkedin", label: "LinkedIn URL" },
      { key: "x", label: "X URL" },
      { key: "youtube", label: "YouTube URL" },
    ],
  },
];

export default function AdminIdentity({ identity }: { identity: SiteIdentity }) {
  const { busy, notice, run } = useAdminAction();
  const [form, setForm] = useState<SiteIdentity>(identity);

  return (
    <div>
      <PageHeading
        title="Site identity"
        description="Company details and social links used across the website."
      />

      <Notice notice={notice} />

      <div className="space-y-5">
        {GROUPS.map((group) => (
          <Panel key={group.title}>
            <h2 className="font-heading text-[18px] text-white">{group.title}</h2>
            <p className="mt-1 text-[12px] text-white/35">{group.description}</p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {group.fields.map((field) => (
                <div key={field.key} className={field.wide ? "sm:col-span-2" : ""}>
                  <label className={labelClass}>{field.label}</label>
                  {field.key === "address" ? (
                    <textarea
                      rows={2}
                      className={inputClass}
                      placeholder={field.placeholder}
                      value={String(form[field.key])}
                      onChange={(event) =>
                        setForm({ ...form, [field.key]: event.target.value })
                      }
                    />
                  ) : (
                    <input
                      className={inputClass}
                      placeholder={field.placeholder}
                      value={String(form[field.key])}
                      onChange={(event) =>
                        setForm({ ...form, [field.key]: event.target.value })
                      }
                    />
                  )}
                </div>
              ))}
            </div>
          </Panel>
        ))}
      </div>

      <button
        type="button"
        disabled={busy}
        onClick={() =>
          run(
            () => adminCall("/api/admin/identity", "PUT", form),
            "Site identity saved.",
          )
        }
        className="mt-5 rounded-full bg-accent px-5 py-2.5 text-[12px] font-semibold text-[#0b1205] transition-colors hover:bg-accent-soft disabled:opacity-60"
      >
        {busy ? "Saving…" : "Save identity"}
      </button>
    </div>
  );
}
