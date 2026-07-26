"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const tools = [
  {
    title: "小红书文案",
    desc: "种草笔记、好物推荐、生活分享",
    icon: "📕",
    href: "/create/xiaohongshu",
    color: "from-pink-50 to-rose-50 text-pink-600",
  },
  {
    title: "SEO文章",
    desc: "关键词优化、长文写作、排名提升",
    icon: "📝",
    href: "/create/seo",
    color: "from-blue-50 to-indigo-50 text-blue-600",
  },
  {
    title: "短视频脚本",
    desc: "抖音/快手/视频号爆款脚本",
    icon: "🎬",
    href: "/create/script",
    color: "from-purple-50 to-violet-50 text-purple-600",
  },
  {
    title: "文章改写扩写",
    desc: "改写、扩写、缩写、翻译",
    icon: "✏️",
    href: "/create/rewrite",
    color: "from-emerald-50 to-teal-50 text-emerald-600",
  },
];

export default function CreatePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
          <div className="mb-10 text-center">
            <h1 className="mb-3 text-3xl font-bold text-slate-900">创作中心</h1>
            <p className="text-slate-500">选择你想要创作的内容类型</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {tools.map((t) => (
              <Link
                key={t.title}
                href={t.href}
                className="card-hover group rounded-xl border border-slate-200 bg-white p-6"
              >
                <div className={`mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${t.color}`}>
                  <span className="text-xl">{t.icon}</span>
                </div>
                <h3 className="mb-1 text-lg font-semibold text-slate-900">{t.title}</h3>
                <p className="text-sm text-slate-500">{t.desc}</p>
              </Link>
            ))}
          </div>

          <div className="mt-12 rounded-xl border border-slate-200 bg-white p-6">
            <h3 className="mb-2 font-semibold text-slate-900">
              <span className="mr-1">💡</span> 使用提示
            </h3>
            <ul className="space-y-1.5 text-sm text-slate-500">
              <li>• 描述越详细，生成的内容越精准</li>
              <li>• 免费用户每天3次生成机会</li>
              <li>• 升级专业版解锁不限次数和批量生成</li>
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
