"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const features = [
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
      </svg>
    ),
    title: "小红书文案",
    desc: "生成爆款种草笔记，涵盖美妆、穿搭、家居等多个类目风格",
    href: "/create/xiaohongshu",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
      </svg>
    ),
    title: "SEO文章",
    desc: "针对百度/谷歌排名优化，自动配关键词密度和标题结构",
    href: "/create/seo",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z" />
      </svg>
    ),
    title: "短视频脚本",
    desc: "抖音/快手/视频号脚本，包含钩子、节奏、转化话术",
    href: "/create/script",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
      </svg>
    ),
    title: "文章改写扩写",
    desc: "一键改写、扩写、缩写，保持原意的同时提升可读性和原创度",
    href: "/create/rewrite",
  },
];

const plans = [
  {
    name: "体验版",
    price: "免费",
    period: "",
    desc: "适合个人体验",
    features: ["每日3次生成", "基础模板", "标准质量", "社区支持"],
    cta: "免费开始",
    highlighted: false,
  },
  {
    name: "专业版",
    price: "¥99",
    period: "/月",
    desc: "适合内容创作者",
    features: ["每月500次生成", "所有模板", "高质量模式", "优先支持", "批量生成"],
    cta: "立即订阅",
    highlighted: true,
  },
  {
    name: "企业版",
    price: "¥499",
    period: "/月",
    desc: "适合团队及企业",
    features: ["每月3000次生成", "所有模板 + 定制", "最高质量模式", "专属客服", "API接入", "数据分析"],
    cta: "联系客服",
    highlighted: false,
  },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50" />
          <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-xs font-medium text-blue-700">
                <span className="flex h-2 w-2 rounded-full bg-blue-500" />
                AI驱动，智能创作
              </div>
              <h1 className="mb-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                让AI帮你写内容
                <br />
                <span className="gradient-text">专注变现</span>
              </h1>
              <p className="mx-auto mb-10 max-w-xl text-lg text-slate-500">
                小红书种草文案、SEO优化长文、短视频爆款脚本
                <br className="hidden sm:block" />
                智写一站式搞定，每天3分钟产出高质量内容
              </p>
              <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <Link
                  href="/create"
                  className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-8 text-base font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:shadow-xl hover:shadow-blue-500/30 sm:w-auto"
                >
                  免费开始创作
                </Link>
                <Link
                  href="#features"
                  className="inline-flex h-12 w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-8 text-base font-semibold text-slate-700 transition hover:bg-slate-50 sm:w-auto"
                >
                  查看功能
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="border-t border-slate-100 bg-white py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold text-slate-900">四大核心功能</h2>
              <p className="text-slate-500">覆盖主流内容创作场景，一个平台就够了</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((f) => (
                <Link
                  key={f.title}
                  href={f.href}
                  className="card-hover group rounded-xl border border-slate-200 bg-white p-6"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-blue-50 to-purple-50 text-blue-600 group-hover:from-blue-100 group-hover:to-purple-100">
                    {f.icon}
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-slate-900">{f.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-500">{f.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="bg-slate-50 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold text-slate-900">三步上手</h2>
              <p className="text-slate-500">无需学习，打开即用</p>
            </div>
            <div className="grid gap-8 sm:grid-cols-3">
              {[
                { step: "01", title: "选择类型", desc: "在小红书文案、SEO文章、短视频脚本中选择你需要的" },
                { step: "02", title: "输入主题", desc: "简单描述你的需求，比如产品名称、关键词、目标人群" },
                { step: "03", title: "一键生成", desc: "AI自动生成高质量内容，支持复制和多次修改" },
              ].map((s) => (
                <div key={s.step} className="text-center">
                  <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 text-xl font-bold text-white shadow-lg">
                    {s.step}
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-slate-900">{s.title}</h3>
                  <p className="text-sm text-slate-500">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="border-t border-slate-100 bg-white py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold text-slate-900">简单透明的定价</h2>
              <p className="text-slate-500">先从免费开始，用得满意再升级</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-3">
              {plans.map((p) => (
                <div
                  key={p.name}
                  className={`relative rounded-2xl border p-8 ${
                    p.highlighted
                      ? "border-blue-200 bg-gradient-to-b from-blue-50 to-white shadow-lg shadow-blue-500/5"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  {p.highlighted && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-1 text-xs font-medium text-white">
                      最受欢迎
                    </div>
                  )}
                  <h3 className="mb-1 text-lg font-semibold text-slate-900">{p.name}</h3>
                  <p className="mb-4 text-sm text-slate-500">{p.desc}</p>
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-slate-900">{p.price}</span>
                    <span className="text-slate-500">{p.period}</span>
                  </div>
                  <ul className="mb-8 space-y-3">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-slate-600">
                        <svg className="h-4 w-4 flex-shrink-0 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    className={`w-full rounded-xl py-3 text-sm font-semibold transition ${
                      p.highlighted
                        ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md hover:shadow-lg"
                        : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {p.cta}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-20">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
            <h2 className="mb-4 text-3xl font-bold text-white">现在开始，让AI帮你创作</h2>
            <p className="mb-8 text-lg text-blue-100">每天3分钟，轻松搞定内容输出</p>
            <Link
              href="/create"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-white px-10 text-base font-semibold text-blue-700 shadow-lg transition hover:shadow-xl"
            >
              免费开始使用
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
