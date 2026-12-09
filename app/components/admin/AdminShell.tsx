"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { MiniIcon, type MiniIconName } from "../Icons";
import { Modal } from "./ui";

type Counts = {
  categories: number;
  products: number;
  faqs: number;
  blogs: number;
  enquiries: number;
};

type NavItem = {
  href: string;
  label: string;
  icon: MiniIconName;
  count?: keyof Counts;
};

const GROUPS: { title: string; items: NavItem[] }[] = [
  {
    title: "Workspace",
    items: [
      { href: "/admin/dashboard", label: "Overview", icon: "grid" },
      {
        href: "/admin/dashboard/enquiries",
        label: "Enquiries",
        icon: "chat",
        count: "enquiries",
      },
    ],
  },
  {
    title: "Catalogue",
    items: [
      {
        href: "/admin/dashboard/categories",
        label: "Categories",
        icon: "box",
        count: "categories",
      },
      {
        href: "/admin/dashboard/products",
        label: "Products",
        icon: "tag",
        count: "products",
      },
    ],
  },
  {
    title: "Site",
    items: [
      {
        href: "/admin/dashboard/faqs",
        label: "FAQs",
        icon: "help",
        count: "faqs",
      },
      {
        href: "/admin/dashboard/blogs",
        label: "Blogs",
        icon: "book",
        count: "blogs",
      },
      {
        href: "/admin/dashboard/identity",
        label: "Site identity",
        icon: "user",
      },
    ],
  },
];

const FLAT_ITEMS = GROUPS.flatMap((group) => group.items);

function isActive(pathname: string, href: string) {
  if (href === "/admin/dashboard") return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function AdminShell({
  counts,
  children,
}: {
  counts: Counts;
  children: React.ReactNode;
}) {
  const pathname = usePathname() || "/admin/dashboard";
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const current = FLAT_ITEMS.find((item) => isActive(pathname, item.href));
  const title = current?.label || "Dashboard";

  const logout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      router.push("/admin");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  };

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 px-5 py-6">
        <Image
          src="/deetc-mark.png"
          alt=""
          width={153}
          height={147}
          className="h-9 w-auto"
        />
        <div>
          <p className="font-heading text-[17px] font-bold tracking-[0.05em] text-[#4C93DD]">
            DEETC
          </p>
          <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-white/30">
            Admin console
          </p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 pb-6">
        {GROUPS.map((group) => (
          <div key={group.title} className="mt-5 first:mt-1">
            <p className="px-3 font-mono text-[8.5px] uppercase tracking-[0.18em] text-white/25">
              {group.title}
            </p>
            <ul className="mt-2 space-y-0.5">
              {group.items.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`group flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-[13px] transition-colors ${
                        active
                          ? "bg-white/[0.07] text-white"
                          : "text-white/50 hover:bg-white/[0.04] hover:text-white"
                      }`}
                    >
                      <MiniIcon
                        name={item.icon}
                        className={`h-4 w-4 shrink-0 ${
                          active ? "text-accent" : "text-white/35 group-hover:text-white/70"
                        }`}
                      />
                      <span className="flex-1 truncate">{item.label}</span>
                      {item.count !== undefined ? (
                        <span
                          className={`rounded-full px-1.5 py-0.5 font-mono text-[8.5px] ${
                            active
                              ? "bg-accent/20 text-accent"
                              : "bg-white/[0.06] text-white/35"
                          }`}
                        >
                          {counts[item.count]}
                        </span>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-white/[0.07] p-4">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-lg px-2 py-2 font-mono text-[9px] uppercase tracking-[0.12em] text-white/40 transition-colors hover:text-white"
        >
          <MiniIcon name="pin" className="h-3.5 w-3.5" />
          View website
        </Link>
        <button
          type="button"
          onClick={() => {
            setOpen(false);
            setLogoutOpen(true);
          }}
          className="mt-1 flex w-full items-center gap-2 rounded-lg px-2 py-2 font-mono text-[9px] uppercase tracking-[0.12em] text-white/40 transition-colors hover:text-red-300"
        >
          <MiniIcon name="shield" className="h-3.5 w-3.5" />
          Log out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0d1010] text-white lg:grid lg:grid-cols-[256px_minmax(0,1fr)]">
      {/* Mobile top bar */}
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-white/[0.07] bg-[#0a0c0c]/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <Link href="/admin/dashboard" className="flex items-center gap-2.5">
          <Image
            src="/deetc-mark.png"
            alt=""
            width={153}
            height={147}
            className="h-7 w-auto"
          />
          <span className="font-heading text-[15px] font-bold tracking-[0.05em] text-[#4C93DD]">
            DEETC
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close admin menu" : "Open admin menu"}
          aria-expanded={open}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white"
        >
          <span className="relative block h-3 w-4">
            <span
              className={`absolute left-0 top-0 h-px w-full bg-current transition-all duration-300 ${
                open ? "top-1/2 rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current transition-all duration-300 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute bottom-0 left-0 h-px w-full bg-current transition-all duration-300 ${
                open ? "bottom-1/2 -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-[256px] border-r border-white/[0.07] bg-[#0a0c0c] transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {sidebar}
      </aside>

      {open ? (
        <button
          type="button"
          aria-label="Close admin menu"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
        />
      ) : null}

      {/* Content */}
      <main className="min-w-0">
        <div className="hidden items-center justify-between border-b border-white/[0.07] px-8 py-4 lg:flex">
          <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-white/30">
            <span>Admin</span>
            <span aria-hidden="true">/</span>
            <span className="text-white/60">{title}</span>
          </div>
          <Link
            href="/"
            className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/35 transition-colors hover:text-accent"
          >
            www.deetc.in →
          </Link>
        </div>

        <div className="mx-auto w-full max-w-[1180px] px-4 py-7 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </div>
      </main>

      <Modal
        open={logoutOpen}
        title="Log out?"
        description="You will be returned to the admin login screen. Unsaved changes will be lost."
        onClose={() => setLogoutOpen(false)}
      >
        <div className="flex flex-wrap items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => setLogoutOpen(false)}
            className="rounded-full border border-white/15 px-4 py-2.5 text-[12px] text-white/60 transition-colors hover:border-white/30 hover:text-white"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={logout}
            disabled={loggingOut}
            className="rounded-full bg-red-500/90 px-5 py-2.5 text-[12px] font-semibold text-white transition-colors hover:bg-red-500 disabled:opacity-60"
          >
            {loggingOut ? "Logging out…" : "Log out"}
          </button>
        </div>
      </Modal>
    </div>
  );
}
