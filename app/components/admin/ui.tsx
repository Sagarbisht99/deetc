"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { MiniIcon } from "../Icons";

export const inputClass =
  "w-full rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-[13px] text-white placeholder:text-white/25 focus:border-accent/60 focus:outline-none";

export const labelClass =
  "mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/40";

export async function adminCall(path: string, method: string, body?: unknown) {
  const response = await fetch(path, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Request failed.");
  return data;
}

export function useAdminAction() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ text: string; tone: "ok" | "error" } | null>(
    null,
  );

  const report = (text: string, tone: "ok" | "error" = "ok") => {
    setNotice({ text, tone });
    window.setTimeout(() => setNotice(null), 4200);
  };

  const run = async (
    action: () => Promise<unknown>,
    success: string,
  ): Promise<boolean> => {
    setBusy(true);
    setNotice(null);
    try {
      await action();
      report(success);
      router.refresh();
      return true;
    } catch (error) {
      report(error instanceof Error ? error.message : "Request failed.", "error");
      return false;
    } finally {
      setBusy(false);
    }
  };

  return { busy, notice, run, report };
}

export function Notice({
  notice,
}: {
  notice: { text: string; tone: "ok" | "error" } | null;
}) {
  if (!notice) return null;
  return (
    <div
      className={`mb-5 rounded-lg border px-4 py-3 text-[12.5px] ${
        notice.tone === "error"
          ? "border-red-400/25 bg-red-500/10 text-red-200"
          : "border-accent/25 bg-accent/10 text-white/85"
      }`}
    >
      {notice.text}
    </div>
  );
}

export function usePaged<T>(items: T[], pageSize = 10) {
  const [requestedPage, setPage] = useState(1);
  const pageCount = Math.max(1, Math.ceil(items.length / pageSize));
  const page = Math.min(requestedPage, pageCount);
  const start = (page - 1) * pageSize;

  return {
    page,
    pageCount,
    paged: items.slice(start, start + pageSize),
    setPage,
    total: items.length,
    pageSize,
  };
}

export function Pagination({
  page,
  pageCount,
  onChange,
}: {
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
}) {
  if (pageCount <= 1) return null;

  const pages = Array.from({ length: pageCount }, (_, index) => index + 1);

  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
      <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/30">
        Page {page} of {pageCount}
      </p>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onChange(page - 1)}
          disabled={page === 1}
          className="rounded-md border border-white/10 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-white/50 transition-colors hover:border-white/30 hover:text-white disabled:pointer-events-none disabled:opacity-30"
        >
          Prev
        </button>
        {pages.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onChange(item)}
            aria-current={item === page ? "page" : undefined}
            className={`h-7 min-w-7 rounded-md px-2 font-mono text-[10px] transition-colors ${
              item === page
                ? "bg-accent font-semibold text-[#0b1205]"
                : "border border-white/10 text-white/50 hover:border-white/30 hover:text-white"
            }`}
          >
            {item}
          </button>
        ))}
        <button
          type="button"
          onClick={() => onChange(page + 1)}
          disabled={page === pageCount}
          className="rounded-md border border-white/10 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-white/50 transition-colors hover:border-white/30 hover:text-white disabled:pointer-events-none disabled:opacity-30"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export function Modal({
  open,
  title,
  description,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  description?: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm sm:items-center"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="animate-fade-up relative my-auto w-full max-w-2xl rounded-2xl border border-white/10 bg-[#141818] shadow-[0_30px_90px_rgba(0,0,0,0.7)]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.07] px-6 py-5">
          <div>
            <h2 className="font-heading text-[21px] font-normal text-white">
              {title}
            </h2>
            {description ? (
              <p className="mt-1 text-[12px] leading-[1.6] text-white/40">
                {description}
              </p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-white/50 transition-colors hover:border-white/30 hover:text-white"
          >
            <MiniIcon name="close" className="h-3 w-3" />
          </button>
        </div>

        <div className="max-h-[calc(100dvh-13rem)] overflow-y-auto px-6 py-5">
          {children}
        </div>
      </div>
    </div>
  );
}

export function ImageField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");

  const upload = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      setError("Only image files are allowed.");
      return;
    }
    setUploading(true);
    setError("");
    try {
      const body = new FormData();
      body.append("file", file);
      const response = await fetch("/api/admin/upload", { method: "POST", body });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Upload failed.");
      onChange(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="sm:col-span-2">
      <label className={labelClass}>{label}</label>

      <div
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          const file = event.dataTransfer.files?.[0];
          if (file) upload(file);
        }}
        className={`rounded-xl border border-dashed p-4 transition-colors ${
          dragging
            ? "border-accent bg-accent/10"
            : "border-white/15 bg-white/[0.02] hover:border-white/25"
        }`}
      >
        <div className="flex flex-wrap items-center gap-3">
          {value ? (
            <Image
              src={value}
              alt=""
              width={80}
              height={80}
              className="h-11 w-11 shrink-0 rounded-lg border border-white/10 object-cover"
            />
          ) : (
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-white/35">
              <MiniIcon name="upload" className="h-4 w-4" />
            </span>
          )}

          <div className="min-w-0 flex-1">
            <p className="text-[12.5px] text-white/70">
              {uploading ? "Uploading…" : "Drag & drop an image here"}
            </p>
            <p className="mt-0.5 truncate font-mono text-[8.5px] uppercase tracking-[0.1em] text-white/25">
              {value || "png, jpg, webp · max 8 MB"}
            </p>
          </div>

          <label
            className={`cursor-pointer rounded-full border border-white/20 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.12em] transition-colors hover:border-accent hover:text-accent ${
              uploading ? "pointer-events-none text-white/30" : "text-white/60"
            }`}
          >
            Browse
            <input
              type="file"
              accept="image/*"
              className="hidden"
              disabled={uploading}
              onChange={(event) => {
                const file = event.target.files?.[0];
                event.target.value = "";
                if (file) upload(file);
              }}
            />
          </label>
        </div>
      </div>

      {error ? <p className="mt-2 text-[11px] text-red-300">{error}</p> : null}

      <input
        className={`${inputClass} mt-2`}
        value={value}
        placeholder="https://ik.imagekit.io/... or /images/..."
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}

export function PageHeading({
  title,
  description,
  meta,
  action,
}: {
  title: string;
  description?: string;
  meta?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="font-heading text-[24px] font-normal text-white sm:text-[28px]">
          {title}
        </h1>
        {description ? (
          <p className="mt-2 max-w-[620px] text-[13px] leading-[1.7] text-white/45">
            {description}
          </p>
        ) : null}
      </div>
      <div className="flex items-center gap-3">
        {meta ? (
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/30">
            {meta}
          </p>
        ) : null}
        {action}
      </div>
    </div>
  );
}

export function Panel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-xl border border-white/[0.08] bg-[#141818] p-5 sm:p-6 ${className}`}
    >
      {children}
    </div>
  );
}
