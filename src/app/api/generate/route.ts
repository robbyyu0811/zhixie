import { NextResponse } from "next/server";

interface GenerateRequest {
  type: string;
  fields: Record<string, string>;
}

const systemPrompts: Record<string, string> = {
  xiaohongshu: `你是一个专业的小红书内容创作专家。请根据用户输入的信息，生成一篇高质量的小红书种草笔记。

要求：
1. 标题：吸引眼球的标题，可以用数字、问句、反差等技巧，20字以内
2. 正文：口语化、真诚感，多用emoji，分段清晰，800-1200字
3. 标签：5-10个相关标签，用#号开头
4. 整体风格要符合小红书平台的调性：真实、有温度、有细节

输出格式：
📌 标题：[标题]

📝 正文：
[正文内容]

🏷️ 标签：
[标签列表]`,

  seo: `你是一个专业的SEO内容创作专家。请根据用户输入的信息，生成一篇高质量的SEO优化文章。

要求：
1. 标题：包含核心关键词，吸引点击
2. 文章结构：H1-H3标题层次清晰
3. 关键词密度：核心关键词自然出现3-5次
4. 长度按用户要求
5. 包含：引言、正文（分章节）、结语
6. 适合百度/谷歌搜索引擎排名

输出格式：
# [标题]

## 引言
[引言内容]

## [章节1]
[内容]

## [章节2]
[内容]

...

## 结语
[结语内容]`,

  script: `你是一个专业的短视频脚本创作专家。请根据用户输入的信息，生成一个完整的短视频脚本。

要求：
1. 钩子（前3秒）：吸引注意力的开场
2. 节奏把控：每15-20秒一个信息点
3. 画面描述：每个镜头对应的画面和文字
4. 口播文案：自然口语化的旁白
5. 转化话术：结尾引导关注/购买

输出格式：
🎬 视频主题：[主题]
⏱️ 时长：[时长]
🎯 目标人群：[人群]

📋 脚本内容：

| 时间 | 画面 | 口播文案 |
|------|------|----------|
| 0-3s | [画面描述] | [文案] |
| ... | ... | ... |

🔥 标题建议：
[3个备选标题]

🏷️ 标签建议：
[标签列表]`,

  rewrite: `你是一个专业的文字处理专家。请根据用户输入的信息，对原文进行处理。

要求：
1. 严格保留原文的核心信息和观点
2. 根据用户选择的处理方式（改写/扩写/缩写/翻译）进行相应处理
3. 改写：保持原意，更换表达方式，提升可读性
4. 扩写：在原文基础上增加细节、案例、数据
5. 缩写：提炼核心要点，删减冗余
6. 翻译：准确翻译，符合目标语言习惯
7. 保持逻辑清晰，段落分明

输出格式：
[处理后内容]

---
📝 处理说明：[改写/扩写/缩写/翻译]
📊 字数变化：[原文字数] → [新文字数]`,
};

const defaultSystemPrompt = `你是一个专业的内容创作助手。请根据用户的要求生成高质量的内容。
输出要结构清晰、内容详实、语言流畅。`;

// Demo mode content for when no API key is configured
const demoContents: Record<string, string> = {
  xiaohongshu: `📌 标题：用了28天素颜出门被夸了3次！这瓶精华真的绝了

📝 正文：
姐妹们！！！我终于找到本命精华了！！

先交代一下我的肤质：混油皮，T区出油严重，脸颊偏干，还有痘印困扰😭

之前试了七八种精华都没啥效果，直到上个月闺蜜硬塞给我这瓶...

说实话一开始我是拒绝的，毕竟踩雷踩怕了。但用了第一周就觉得皮肤变嫩了！摸着滑滑的那种！两周后照镜子发现痘印淡了好多... 真的不是心理作用！

最惊喜的是用了28天后，同事问我是不是打了水光针😳 其实就只是早晚坚持用这个精华而已！

✨ 质地：清爽不粘腻，油皮友好
✨ 成分：烟酰胺+玻尿酸，锁水提亮一步到位
✨ 价格：200+的价格能有这个效果真的良心

总结：油皮混油皮的姐妹闭眼入！干皮的话记得叠加面霜~

🏷️ 标签：
#护肤 #精华推荐 #油皮护肤 #好物分享 #平价护肤 #变美 #素颜 #护肤心得`,

  seo: `# 2026年家用咖啡机怎么选？5款高性价比咖啡机推荐指南

## 引言
每天早上喝一杯现磨咖啡，已经成为越来越多人的生活习惯。但面对市场上琳琅满目的咖啡机，很多新手都不知道该怎么选。本文将从咖啡机类型、选购要点、高性价比推荐三个方面，帮你找到最适合自己的那台咖啡机。

## 家用咖啡机的三种主流类型

### 1. 意式半自动咖啡机
适合追求咖啡品质和仪式感的用户。需要自己研磨、压粉、萃取，可玩性高。

### 2. 意式全自动咖啡机
一键操作，从研磨到萃取全部自动化。适合懒人和上班族。

### 3. 胶囊咖啡机
最方便的选择，放入胶囊按一下就好。适合预算有限、追求便利的用户。

## 选购咖啡机的5个关键点

1. **预算**：500-2000元入门，2000-5000元中端，5000元以上高端
2. **使用频率**：每天1-2杯选半自动或胶囊，3杯以上选全自动
3. **空间大小**：确认厨房台面尺寸
4. **清洁维护**：是否容易清洗，是否有自清洁功能
5. **附加功能**：奶泡系统、温杯功能、预约功能

## 2026年5款高性价比推荐

...（产品推荐详情）

## 结语
选咖啡机最重要的是匹配自己的实际需求和生活习惯。希望这篇指南能帮你找到心仪的那台咖啡机！`,

  script: `🎬 视频主题：测评某品牌洗发水
⏱️ 时长：30-60秒
🎯 目标人群：有头皮出油、头屑困扰的年轻女性

📋 脚本内容：

| 时间 | 画面 | 口播文案 |
|------|------|----------|
| 0-3s | 镜头怼脸拍头发，展示毛躁/出油状态 | "如果你也和我一样，洗完头第二天就油到可以炒菜..." |
| 3-8s | 展示洗发水瓶身，挤出膏体特写 | "那这瓶XX洗发水，你一定要看完！" |
| 8-20s | 洗头过程，泡沫丰富画面 | "我用了三周，最大的感受就是——控油真的太强了！之前一天就油，现在能撑三天！" |
| 20-35s | 吹干后头发对比，蓬松感展示 | "而且它不是那种洗完干涩的感觉，反而很顺滑。看这个蓬松度，发量都显多了！" |
| 35-50s | 成分解释，字幕配合 | "核心成分是xxx和xxx，在控油的同时修护头皮屏障。敏头皮也能用！" |
| 50-60s | 产品+价格展示，引导关注 | "现在活动价才xx块钱，链接放评论区了。关注我，下期测更多好物！" |

🔥 标题建议：
1. 三天不洗头也不油？！这款洗发水真的绝了
2. 油头救星！28天控油测评来交作业了
3. 闺蜜问我最近用了什么洗发水，头发这么蓬松

🏷️ 标签：
#洗发水测评 #控油洗发水 #油头救星 #好物分享 #护发 #蓬松发型`,

  rewrite: `智能改写模式下的内容示例。

这是一篇经过AI智能改写的文章。改写后的内容保持了原文的核心信息，同时优化了表达方式，使语言更加流畅自然，可读性更高。

主要优化点：
1. 句式结构更加简洁明了
2. 用词更加精准专业
3. 逻辑层次更加清晰
4. 段落过渡更加自然

---
📝 处理说明：智能改写
📊 字数变化：原500字 → 新520字`,
};

export async function POST(request: Request) {
  try {
    const body: GenerateRequest = await request.json();
    const { type, fields } = body;

    if (!type || !fields) {
      return NextResponse.json({ error: "缺少必要参数" }, { status: 400 });
    }

    const systemPrompt = systemPrompts[type] || defaultSystemPrompt;

    // Build user message from fields
    const fieldDescriptions = Object.entries(fields)
      .map(([key, value]) => {
        const labels: Record<string, string> = {
          product: "产品/主题",
          category: "内容类别",
          style: "写作/脚本风格",
          target: "目标人群/卖点",
          keyword: "核心关键词",
          title: "文章主题",
          length: "文章长度",
          extra: "补充说明",
          platform: "发布平台",
          duration: "视频时长",
          original: "原文内容",
          mode: "处理方式",
        };
        const label = labels[key] || key;
        return `${label}：${value}`;
      })
      .join("\n");

    const userMessage = `请根据以下信息生成内容：\n\n${fieldDescriptions}`;

    // Try to call OpenAI API
    const apiKey = process.env.AI_API_KEY;
    const apiBase = process.env.AI_API_BASE || "https://api.openai.com/v1";
    const model = process.env.AI_MODEL || "gpt-4o-mini";

    if (apiKey) {
      try {
        const response = await fetch(`${apiBase}/chat/completions`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model,
            messages: [
              { role: "system", content: systemPrompt },
              { role: "user", content: userMessage },
            ],
            temperature: 0.8,
            max_tokens: 4096,
          }),
        });

        if (!response.ok) {
          const errText = await response.text();
          console.error("AI API error:", response.status, errText);
          throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json();
        const content = data.choices?.[0]?.message?.content;

        if (!content) {
          throw new Error("AI返回内容为空");
        }

        return NextResponse.json({ content });
      } catch (apiError) {
        console.error("AI API call failed, falling back to demo:", apiError);
        // Fall through to demo mode
      }
    }

    // Demo mode - return pre-generated content with a slight delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const demoContent =
      demoContents[type] ||
      `这是一个示例输出。\n\n您已成功连接到智写AI创作平台。\n\n要启用真实的AI生成功能，请配置API密钥：\n1. 在项目根目录创建 .env.local 文件\n2. 添加 AI_API_KEY=your_api_key_here\n3. 可选的：AI_API_BASE（API地址）和 AI_MODEL（模型名称）\n\n支持 OpenAI、DeepSeek、Moonshot 等兼容API。`;

    return NextResponse.json({
      content: demoContent,
      demo: true,
      message: apiKey
        ? "AI API调用失败，已切换至演示模式"
        : "当前为演示模式，配置API密钥后可使用真实AI生成",
    });
  } catch (error) {
    console.error("Generate error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "生成失败" },
      { status: 500 }
    );
  }
}
