"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight } from "./Icons";

export default function AdminLogin() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-5 py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_0%,rgba(16,74,72,0.45)_0%,transparent_70%)]"
      />

      <div className="relative w-full max-w-md rounded-2xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <Image
            src="/deetc-mark.png"
            alt=""
            width={153}
            height={147}
            className="h-11 w-auto"
          />
          <div>
            <p className="font-heading text-[20px] font-bold tracking-[0.05em] text-[#4C93DD]">
              DEETC
            </p>
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/35">
              Admin console
            </p>
          </div>
        </div>

        <h1 className="mt-9 font-heading text-[27px] font-normal text-white">
          Secure access
        </h1>
        <p className="mt-2 text-[13px] leading-[1.7] text-white/50">
          Enter the admin username and password to manage products, categories,
          FAQs, site identity and enquiries.
        </p>

        <form
          className="mt-7"
          onSubmit={async (event) => {
            event.preventDefault();
            setLoading(true);
            setError("");
            try {
              const response = await fetch("/api/admin/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password }),
              });
              const result = await response.json();
              if (!response.ok) throw new Error(result.error || "Login failed.");
              router.push("/admin/dashboard");
              router.refresh();
            } catch (err) {
              setError(err instanceof Error ? err.message : "Login failed.");
            } finally {
              setLoading(false);
            }
          }}
        >
          <label
            className="mb-2 block font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/40"
            htmlFor="admin-username"
          >
            Admin username
          </label>
          <input
            id="admin-username"
            type="text"
            required
            autoFocus
            autoComplete="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            className="w-full rounded-lg border border-white/12 bg-white/[0.04] px-4 py-3 text-[14px] text-white placeholder:text-white/25 focus:border-accent/60 focus:outline-none"
            placeholder="admin"
          />

          <label
            className="mb-2 mt-5 block font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/40"
            htmlFor="admin-password"
          >
            Admin password
          </label>
          <input
            id="admin-password"
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="w-full rounded-lg border border-white/12 bg-white/[0.04] px-4 py-3 text-[14px] text-white placeholder:text-white/25 focus:border-accent/60 focus:outline-none"
            placeholder="••••••••••••"
          />

          {error ? (
            <p className="mt-4 rounded-lg border border-red-500/25 bg-red-500/10 px-3 py-2 text-[12px] text-red-200">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-[12.5px] font-semibold text-[#0b1205] transition-colors hover:bg-accent-soft disabled:opacity-60"
          >
            {loading ? "Checking…" : "Unlock dashboard"}
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
        </form>

        <p className="mt-6 font-mono text-[9px] uppercase leading-[1.7] tracking-[0.1em] text-white/25">
          Credentials are read from the ADMIN_USERNAME and ADMIN_PASSWORD
          environment variables.
        </p>
      </div>
    </div>
  );
}
