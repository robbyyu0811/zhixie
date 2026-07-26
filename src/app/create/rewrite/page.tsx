"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContentGenerator from "@/components/ContentGenerator";

const fields = [
  {
    name: "original",
    label: "原文内容",
    type: "textarea" as const,
    placeholder: "粘贴需要改写或扩写的原文",
  },
  {
    name: "mode",
    label: "处理方式",
    type: "select" as const,
    options: [
      { label: "智能改写（推荐）", value: "智能改写" },
      { label: "扩写（加长内容）", value: "扩写" },
      { label: "缩写（精简要点）", value: "缩写" },
      { label: "翻译成英文", value: "翻译英文" },
      { label: "翻译成中文", value: "翻译中文" },
    ],
  },
  {
    name: "style",
    label: "输出风格",
    type: "select" as const,
    options: [
      { label: "保持原风格", value: "保持原风格" },
      { label: "更正式/专业", value: "正式专业" },
      { label: "更口语化", value: "口语化" },
      { label: "更简洁", value: "简洁" },
      { label: "SEO优化版", value: "SEO优化" },
    ],
  },
];

export default function RewritePage() {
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
          title="文章改写扩写"
          icon="✏️"
          desc="一键改写、扩写、缩写、翻译，保持原意的同时提升可读性和原创度"
          fields={fields}
          apiEndpoint="rewrite"
        />
      </main>
      <Footer />
    </>
  );
}
