export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <div className="mb-3 flex items-center gap-2 text-lg font-bold">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 text-xs text-white">
                智
              </span>
              智写
            </div>
            <p className="text-sm text-slate-500">
              AI驱动的智能内容创作平台，让创作更简单
            </p>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-slate-900">功能</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li>小红书文案生成</li>
              <li>SEO文章生成</li>
              <li>短视频脚本生成</li>
              <li>文章改写扩写</li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-slate-900">联系</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li>邮箱：contact@zhixie.ai</li>
              <li>微信：zhixie_ai</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-slate-200 pt-6 text-center text-sm text-slate-400">
          &copy; 2026 智写. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
