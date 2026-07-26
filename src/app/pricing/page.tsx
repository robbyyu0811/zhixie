"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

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

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <h1 className="mb-4 text-3xl font-bold text-slate-900">定价</h1>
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
                <a
                  href={p.highlighted ? "mailto:contact@zhixie.ai?subject=订阅专业版" : p.name === "企业版" ? "mailto:contact@zhixie.ai?subject=咨询企业版" : "/create"}
                  className={`block w-full rounded-xl py-3 text-center text-sm font-semibold transition ${
                    p.highlighted
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md hover:shadow-lg"
                      : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {p.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
