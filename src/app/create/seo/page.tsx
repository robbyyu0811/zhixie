"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContentGenerator from "@/components/ContentGenerator";

const fields = [
  {
    name: "keyword",
    label: "核心关键词",
    type: "text" as const,
    placeholder: "例：深圳装修公司推荐、家用咖啡机怎么选",
  },
  {
    name: "title",
    label: "文章主题",
    type: "text" as const,
    placeholder: "例：2026年深圳装修公司排名及选择指南",
  },
  {
    name: "length",
    label: "文章长度",
    type: "select" as const,
    options: [
      { label: "短篇（800-1200字）", value: "短篇800-1200字" },
      { label: "中篇（1500-2500字）", value: "中篇1500-2500字" },
      { label: "长篇（3000-5000字，推荐）", value: "长篇3000-5000字" },
    ],
  },
  {
    name: "extra",
    label: "补充说明（可选）",
    type: "textarea" as const,
    placeholder: "需要包含的产品、品牌、数据等信息",
  },
];

export default function SeoPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50">
        <div className="mx-auto max-w-4xl px-4 pt-4 sm:px-6">
          <a
            href="/create"
            className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-slate-600"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            返回
          </a>
        </div>
        <ContentGenerator
          title="SEO文章生成"
          icon="📝"
          desc="生成针对百度/谷歌排名优化的SEO文章，自动规划关键词密度和标题结构"
          fields={fields}
          apiEndpoint="seo"
        />
      </main>
      <Footer />
    </>
  );
}
