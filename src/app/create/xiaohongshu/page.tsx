"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContentGenerator from "@/components/ContentGenerator";

const fields = [
  {
    name: "product",
    label: "产品/主题名称",
    type: "text" as const,
    placeholder: "例：某品牌精华液、周末探店咖啡厅",
  },
  {
    name: "category",
    label: "内容类别",
    type: "select" as const,
    options: [
      { label: "美妆护肤", value: "美妆护肤" },
      { label: "穿搭时尚", value: "穿搭时尚" },
      { label: "美食探店", value: "美食探店" },
      { label: "家居好物", value: "家居好物" },
      { label: "母婴育儿", value: "母婴育儿" },
      { label: "旅行打卡", value: "旅行打卡" },
      { label: "数码科技", value: "数码科技" },
      { label: "读书学习", value: "读书学习" },
    ],
  },
  {
    name: "style",
    label: "写作风格",
    type: "select" as const,
    options: [
      { label: "真诚种草（推荐）", value: "真诚种草" },
      { label: "干货分享", value: "干货分享" },
      { label: "情感共鸣", value: "情感共鸣" },
      { label: "Vlog叙事", value: "Vlog叙事" },
      { label: "对比测评", value: "对比测评" },
    ],
  },
  {
    name: "target",
    label: "目标人群/卖点",
    type: "textarea" as const,
    placeholder: "描述目标受众和核心卖点，如：适合20-30岁油皮女生，主要卖点是控油持妆",
  },
];

export default function XiaohongshuPage() {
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
          title="小红书文案生成"
          icon="📕"
          desc="生成小红书风格的种草笔记，包括标题、正文、标签，适合各类目内容创作"
          fields={fields}
          apiEndpoint="xiaohongshu"
        />
      </main>
      <Footer />
    </>
  );
}
