"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContentGenerator from "@/components/ContentGenerator";

const fields = [
  {
    name: "product",
    label: "产品/主题",
    type: "text" as const,
    placeholder: "例：某品牌洗发水、本地美食探店",
  },
  {
    name: "platform",
    label: "发布平台",
    type: "select" as const,
    options: [
      { label: "抖音", value: "抖音" },
      { label: "快手", value: "快手" },
      { label: "视频号", value: "视频号" },
      { label: "B站", value: "B站" },
      { label: "小红书视频", value: "小红书视频" },
    ],
  },
  {
    name: "duration",
    label: "视频时长",
    type: "select" as const,
    options: [
      { label: "15-30秒（短视频）", value: "15-30秒" },
      { label: "30-60秒（推荐）", value: "30-60秒" },
      { label: "1-3分钟（长视频）", value: "1-3分钟" },
    ],
  },
  {
    name: "style",
    label: "脚本风格",
    type: "select" as const,
    options: [
      { label: "种草推荐", value: "种草推荐" },
      { label: "知识干货", value: "知识干货" },
      { label: "剧情演绎", value: "剧情演绎" },
      { label: "测评对比", value: "测评对比" },
      { label: "Vlog日常", value: "Vlog日常" },
    ],
  },
  {
    name: "target",
    label: "目标人群/卖点",
    type: "textarea" as const,
    placeholder: "描述目标人群和核心卖点，如：针对25-35岁职场女性，解决头发毛躁问题",
  },
];

export default function ScriptPage() {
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
          title="短视频脚本生成"
          icon="🎬"
          desc="生成抖音/快手/视频号的爆款短视频脚本，包含钩子、节奏、转化话术"
          fields={fields}
          apiEndpoint="script"
        />
      </main>
      <Footer />
    </>
  );
}
