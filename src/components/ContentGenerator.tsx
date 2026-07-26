"use client";

import { useState } from "react";

interface Field {
  name: string;
  label: string;
  type: "text" | "textarea" | "select";
  placeholder?: string;
  options?: { label: string; value: string }[];
}

interface ContentGeneratorProps {
  title: string;
  icon: string;
  desc: string;
  fields: Field[];
  apiEndpoint: string;
}

export default function ContentGenerator({ title, icon, desc, fields, apiEndpoint }: ContentGeneratorProps) {
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [dailyUsed, setDailyUsed] = useState(0);
  const [showPricing, setShowPricing] = useState(false);

  const handleChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    // Check daily limit
    if (dailyUsed >= 3) {
      setShowPricing(true);
      return;
    }

    setLoading(true);
    setError("");
    setResult("");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: apiEndpoint, fields: formData }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || "生成失败，请稍后重试");
      }

      const data = await res.json();
      setResult(data.content);
      setDailyUsed((prev) => prev + 1);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
      const textarea = document.createElement("textarea");
      textarea.value = result;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="mb-8">
        <div className="mb-2 flex items-center gap-2">
          <span className="text-2xl">{icon}</span>
          <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
        </div>
        <p className="text-sm text-slate-500">{desc}</p>
        <div className="mt-2 flex items-center gap-2">
          <span className="text-xs text-slate-400">
            今日已用 {dailyUsed} / 3 次
          </span>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-5">
        {/* Form */}
        <div className="lg:col-span-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="mb-4 text-sm font-semibold text-slate-900">输入信息</h2>
            <div className="space-y-4">
              {fields.map((field) => (
                <div key={field.name}>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    {field.label}
                  </label>
                  {field.type === "textarea" ? (
                    <textarea
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                      rows={4}
                      placeholder={field.placeholder}
                      value={formData[field.name] || ""}
                      onChange={(e) => handleChange(field.name, e.target.value)}
                    />
                  ) : field.type === "select" ? (
                    <select
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                      value={formData[field.name] || ""}
                      onChange={(e) => handleChange(field.name, e.target.value)}
                    >
                      <option value="">请选择</option>
                      {field.options?.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                      type="text"
                      placeholder={field.placeholder}
                      value={formData[field.name] || ""}
                      onChange={(e) => handleChange(field.name, e.target.value)}
                    />
                  )}
                </div>
              ))}
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    AI正在生成...
                  </span>
                ) : (
                  "开始生成"
                )}
              </button>
            </div>

            {error && (
              <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </div>
            )}
          </div>
        </div>

        {/* Result */}
        <div className="lg:col-span-3">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-900">生成结果</h2>
              {result && (
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50"
                >
                  {copied ? (
                    <>
                      <svg className="h-3.5 w-3.5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      已复制
                    </>
                  ) : (
                    <>
                      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      复制
                    </>
                  )}
                </button>
              )}
            </div>
            <div className="min-h-[300px] rounded-lg border border-slate-100 bg-slate-50 p-4">
              {loading ? (
                <div className="flex h-full items-center justify-center py-12">
                  <div className="text-center">
                    <div className="mb-3 flex justify-center gap-1">
                      <span className="h-2 w-2 animate-bounce rounded-full bg-blue-400" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-purple-400" style={{ animationDelay: "0.1s" }} />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-pink-400" style={{ animationDelay: "0.2s" }} />
                    </div>
                    <p className="text-sm text-slate-400">AI正在思考中...</p>
                  </div>
                </div>
              ) : result ? (
                <pre className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700">{result}</pre>
              ) : (
                <div className="flex h-full items-center justify-center py-12">
                  <div className="text-center">
                    <div className="mb-2 text-3xl">{icon}</div>
                    <p className="text-sm text-slate-400">填写左侧信息，点击生成</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Upgrade Modal */}
      {showPricing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <h3 className="mb-2 text-lg font-semibold text-slate-900">每日免费次数已用完</h3>
            <p className="mb-6 text-sm text-slate-500">
              升级专业版即可解锁不限次数生成、批量创作等高级功能
            </p>
            <div className="mb-6 rounded-xl border border-blue-100 bg-blue-50 p-4">
              <div className="text-lg font-bold text-slate-900">¥99<span className="text-sm font-normal text-slate-500">/月</span></div>
              <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
                <li>✓ 每月500次生成</li>
                <li>✓ 所有模板解锁</li>
                <li>✓ 高质量模式</li>
                <li>✓ 批量生成</li>
              </ul>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowPricing(false)}
                className="flex-1 rounded-lg border border-slate-200 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                稍后再说
              </button>
              <button
                onClick={() => {
                  setShowPricing(false);
                  window.location.href = "/#pricing";
                }}
                className="flex-1 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 py-2.5 text-sm font-semibold text-white shadow-sm"
              >
                立即升级
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
