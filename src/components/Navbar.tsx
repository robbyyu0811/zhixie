"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 text-sm text-white">
              智
            </span>
            <span>智写</span>
          </Link>

          <div className="hidden items-center gap-6 md:flex">
            <Link href="/" className="text-sm font-medium text-slate-600 hover:text-slate-900">
              首页
            </Link>
            <Link href="/create" className="text-sm font-medium text-slate-600 hover:text-slate-900">
              创作中心
            </Link>
            <Link href="/pricing" className="text-sm font-medium text-slate-600 hover:text-slate-900">
              定价
            </Link>
            <Link
              href="/create"
              className="rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:shadow-md"
            >
              开始创作
            </Link>
          </div>

          <button
            className="md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileOpen && (
          <div className="flex flex-col gap-3 border-t border-slate-100 py-4 md:hidden">
            <Link href="/" className="text-sm text-slate-600" onClick={() => setMobileOpen(false)}>首页</Link>
            <Link href="/create" className="text-sm text-slate-600" onClick={() => setMobileOpen(false)}>创作中心</Link>
            <Link href="/pricing" className="text-sm text-slate-600" onClick={() => setMobileOpen(false)}>定价</Link>
            <Link
              href="/create"
              className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-sm font-medium text-white"
              onClick={() => setMobileOpen(false)}
            >
              开始创作
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
