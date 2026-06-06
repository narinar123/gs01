import { useEffect, useMemo, useState } from "react";

type CategoryId = "assistants" | "writing" | "image" | "video";
type Route =
  | { name: "home" }
  | { name: "tool"; slug: string }
  | { name: "transparency" }
  | { name: "submit" };

type Product = {
  id: string;
  name: string;
  category: CategoryId;
  categories: CategoryId[];
  description: string;
  url: string;
  logo: string;
  score: number;
  pricing: string;
  tags: string[];
};

type Category = {
  id: CategoryId;
  name: string;
  intro: string;
  accent: string;
  productIds: string[];
};

const logoUrl = (file: string) => `https://comparateur-ia.com/partners/${file}`;

const categories: Category[] = [
  {
    id: "assistants",
    name: "AI Assistants",
    intro: "Agents, copilots, research assistants, and workspace AI for daily work.",
    accent: "#14b8a6",
    productIds: [
      "clickup-ai",
      "agentova-ai",
      "chatseo",
      "sider-ai",
      "airia",
      "consensus",
      "customgpt-ai",
      "hume-ai",
      "mindstudio",
      "mylens-ai",
    ],
  },
  {
    id: "writing",
    name: "Writing AI",
    intro: "Copywriting, editing, SEO, translation, and documentation tools.",
    accent: "#8b5cf6",
    productIds: [
      "pangram-labs",
      "finseo-ai",
      "surfer-seo",
      "quillbot",
      "hubspot-ai-email-writer",
      "tailwind-ghostwriter",
      "anyword",
      "contentful-ai",
      "deepl",
      "docuwriter",
    ],
  },
  {
    id: "image",
    name: "Image AI",
    intro: "Image generation, retouching, logos, portraits, and creative assets.",
    accent: "#f97316",
    productIds: [
      "pixlr",
      "adcreative-ai",
      "logome-ai",
      "promptsref",
      "sjinn",
      "brandcrowd-ai-logo",
      "candyicons",
      "design-com",
      "logoai",
      "media-io-portrait-generator",
    ],
  },
  {
    id: "video",
    name: "Video AI",
    intro: "Video editors, avatars, localization, ads, and text-to-video generation.",
    accent: "#0ea5e9",
    productIds: [
      "vidnoz",
      "descript",
      "capcut",
      "heygen",
      "flexclip",
      "sjinn",
      "anam-ai",
      "ai-video-translator",
      "waymark",
      "google-veo",
    ],
  },
];

const products: Product[] = [
  {
    id: "clickup-ai",
    name: "ClickUp AI",
    category: "assistants",
    categories: ["assistants"],
    logo: logoUrl("clickup-ai.png"),
    url: "https://try.web.clickup.com/4d483qrsddrh",
    score: 4.9,
    pricing: "Paid add-on",
    tags: ["Project management", "Task summaries", "Workspace search"],
    description:
      "Productivity suite with built-in AI: summaries, writing, turning notes into tasks, workspace search, and faster execution for teams.",
  },
  {
    id: "agentova-ai",
    name: "Agentova AI",
    category: "assistants",
    categories: ["assistants"],
    logo: logoUrl("agentova-ai.png"),
    url: "https://agentova.ai?fpr=comparateuria",
    score: 4.8,
    pricing: "Subscription",
    tags: ["AI agents", "Support automation", "Integrations"],
    description:
      "French AI agent platform with up to 8 specialized agents to automate support, outreach, content, and admin tasks through integrations.",
  },
  {
    id: "blackbox-ai",
    name: "Blackbox AI",
    category: "assistants",
    categories: ["assistants"],
    logo: logoUrl("blackbox-ai.png"),
    url: "https://blackboxai.partnerlinks.io/v4hw4d9vpdo9",
    score: 4.7,
    pricing: "Subscription",
    tags: ["Coding agents", "IDE assistant", "Parallel execution"],
    description:
      "AI coding agent platform with parallel multi-agent execution across CLI, IDE, API, and mobile workflows.",
  },
  {
    id: "emergent-ai",
    name: "Emergent AI",
    category: "assistants",
    categories: ["assistants"],
    logo: logoUrl("emergent-ai.png"),
    url: "https://get.emergent.sh/erg19vlcynuq",
    score: 4.6,
    pricing: "Subscription",
    tags: ["Vibe coding", "App generation", "Deployment"],
    description:
      "Vibe-coding platform to build and deploy web or mobile apps through conversation.",
  },
  {
    id: "chatseo",
    name: "ChatSEO",
    category: "assistants",
    categories: ["assistants", "writing"],
    logo: logoUrl("chatseo.png"),
    url: "https://chatseo.app/?ref=comparateur-ia",
    score: 4.7,
    pricing: "Subscription",
    tags: ["SEO", "Search Console", "Prioritization"],
    description:
      "AI SEO consultant connected to Search Console to surface the priorities that can grow your organic traffic.",
  },
  {
    id: "sider-ai",
    name: "sider.ai",
    category: "assistants",
    categories: ["assistants", "writing"],
    logo: logoUrl("sider-ai.png"),
    url: "https://sider.ai/?linkId=lp_131376&sourceId=gb-web-studio&tenantId=sider",
    score: 4.6,
    pricing: "Freemium",
    tags: ["Browser sidebar", "Summaries", "Translation"],
    description:
      "Browser sidebar AI assistant to write, translate, and summarize web pages, PDFs, and YouTube videos using multiple top models.",
  },
  {
    id: "airia",
    name: "Airia",
    category: "assistants",
    categories: ["assistants"],
    logo: logoUrl("airia.png"),
    url: "https://try.airia.com/dvggevdlzg8c",
    score: 4.7,
    pricing: "Enterprise",
    tags: ["Agent orchestration", "Governance", "Secure integrations"],
    description:
      "Enterprise AI agent orchestration platform with no-code building, governance, and more than 1000 secure integrations.",
  },
  {
    id: "consensus",
    name: "Consensus",
    category: "assistants",
    categories: ["assistants"],
    logo: logoUrl("consensus-app.png"),
    url: "https://get.consensus.app/1kqzie62trvv",
    score: 4.6,
    pricing: "Freemium",
    tags: ["Research", "Scientific search", "Evidence"],
    description:
      "AI-powered scientific search engine that answers questions using peer-reviewed research.",
  },
  {
    id: "customgpt-ai",
    name: "CustomGPT.ai",
    category: "assistants",
    categories: ["assistants"],
    logo: logoUrl("customgpt-ai.png"),
    url: "https://customgpt.ai/?fpr=gbwebstudio",
    score: 4.5,
    pricing: "Subscription",
    tags: ["Custom chatbot", "Knowledge base", "Automation"],
    description:
      "CustomGPT.ai helps teams build AI assistants on their own content for support, knowledge search, and workflow automation.",
  },
  {
    id: "hume-ai",
    name: "Hume AI",
    category: "assistants",
    categories: ["assistants", "video"],
    logo: logoUrl("hume-ai.png"),
    url: "https://try.hume.ai/b82gi0wlgw77",
    score: 4.6,
    pricing: "Usage based",
    tags: ["Voice agents", "Text-to-speech", "Emotion AI"],
    description:
      "Hume AI provides emotional, natural-sounding AI voices and real-time voice agents for more human conversations.",
  },
  {
    id: "mindstudio",
    name: "MindStudio",
    category: "assistants",
    categories: ["assistants"],
    logo: logoUrl("mindstudio-ai.png"),
    url: "https://get.mindstudio.ai/seha2x3hbw48",
    score: 4.5,
    pricing: "Freemium",
    tags: ["Workflow automation", "Custom apps", "Model routing"],
    description:
      "MindStudio is an AI tool for workflow automation, internal assistants, and faster writing without heavy engineering.",
  },
  {
    id: "mylens-ai",
    name: "MyLens AI",
    category: "assistants",
    categories: ["assistants", "writing"],
    logo: logoUrl("mylens.png"),
    url: "https://mylens.ai/?aff=GBWebStudio",
    score: 4.4,
    pricing: "Freemium",
    tags: ["Note taking", "Visual timelines", "Summaries"],
    description:
      "MyLens AI turns notes and topics into clear visual summaries, timelines, and learning-friendly overviews.",
  },
  {
    id: "fish-audio",
    name: "Fish Audio",
    category: "video",
    categories: ["video"],
    logo: logoUrl("fish-audio.png"),
    url: "https://fish.audio/?fpr=geoffrey53",
    score: 4.6,
    pricing: "Freemium",
    tags: ["Voice cloning", "Text-to-speech", "Audio generation"],
    description:
      "Fish Audio offers AI voice cloning and text-to-speech with a large community voice library and multilingual support.",
  },
  {
    id: "pangram-labs",
    name: "Pangram Labs",
    category: "writing",
    categories: ["writing"],
    logo: logoUrl("pangram-labs.png"),
    url: "https://affiliate.pangram.com/jae836m8w78w",
    score: 4.8,
    pricing: "Subscription",
    tags: ["AI detection", "LMS integrations", "Content review"],
    description:
      "Segment-by-segment AI content detector with 4-level classification, strong accuracy, and native LMS integrations.",
  },
  {
    id: "finseo-ai",
    name: "FinSEO.ai",
    category: "writing",
    categories: ["writing"],
    logo: logoUrl("finseo-ai.png"),
    url: "https://www.finseo.ai/?ref=GBWebStudio",
    score: 4.6,
    pricing: "Subscription",
    tags: ["SEO articles", "On-page SEO", "Content planning"],
    description:
      "FinSEO.ai helps teams produce blog posts, article briefs, and on-page SEO optimizations faster.",
  },
  {
    id: "surfer-seo",
    name: "Surfer SEO",
    category: "writing",
    categories: ["writing"],
    logo: logoUrl("surferseo.png"),
    url: "https://get.surferseo.com/p3yh05olzbz2",
    score: 4.7,
    pricing: "Subscription",
    tags: ["SEO editor", "Content briefs", "SERP analysis"],
    description:
      "Surfer SEO combines content scoring, keyword guidance, and AI writing workflows for teams focused on organic search.",
  },
  {
    id: "quillbot",
    name: "QuillBot",
    category: "writing",
    categories: ["writing"],
    logo: logoUrl("quillbot.png"),
    url: "https://try.quillbot.com/a9o7331g5qk3",
    score: 4.6,
    pricing: "Freemium",
    tags: ["Paraphrasing", "Grammar", "Summaries"],
    description:
      "Writing assistant focused on paraphrasing and editing: rewrite, improve clarity, fix grammar, translate, and summarize content.",
  },
  {
    id: "hubspot-ai-email-writer",
    name: "HubSpot AI Email Writer",
    category: "writing",
    categories: ["writing"],
    logo: logoUrl("hubspot-ai-email-writer.png"),
    url: "https://www.hubspot.com/products/marketing/ai-email-writer",
    score: 4.4,
    pricing: "Freemium",
    tags: ["Email writing", "Marketing", "CRM"],
    description:
      "AI email writer for marketing and sales teams to draft, personalize, and refine campaign messages.",
  },
  {
    id: "tailwind-ghostwriter",
    name: "Tailwind Ghostwriter",
    category: "writing",
    categories: ["writing"],
    logo: logoUrl("tailwind-ghostwriter.png"),
    url: "https://www.tailwindapp.com/ghostwriter",
    score: 4.4,
    pricing: "Subscription",
    tags: ["Social copy", "Pinterest", "Ecommerce"],
    description:
      "AI copy assistant for social teams to plan posts, write captions, and generate ecommerce-friendly content.",
  },
  {
    id: "anyword",
    name: "Anyword",
    category: "writing",
    categories: ["writing"],
    logo: logoUrl("anyword.png"),
    url: "https://anyword.com/",
    score: 4.5,
    pricing: "Subscription",
    tags: ["Marketing copy", "Prediction", "Brand voice"],
    description:
      "AI predictive marketing copywriting platform for performance marketing teams and brand content workflows.",
  },
  {
    id: "contentful-ai",
    name: "Contentful AI",
    category: "writing",
    categories: ["writing"],
    logo: logoUrl("contentful.png"),
    url: "https://www.contentful.com/",
    score: 4.5,
    pricing: "Enterprise",
    tags: ["Headless CMS", "Content operations", "Localization"],
    description:
      "Contentful AI brings AI assistance into a headless CMS for content, localization, and digital experience teams.",
  },
  {
    id: "deepl",
    name: "DeepL",
    category: "writing",
    categories: ["writing"],
    logo: logoUrl("deepl.png"),
    url: "https://www.deepl.com/",
    score: 4.8,
    pricing: "Freemium",
    tags: ["Translation", "Writing", "Enterprise"],
    description:
      "DeepL offers high-quality machine translation and writing assistance for international professionals and enterprises.",
  },
  {
    id: "docuwriter",
    name: "DocuWriter",
    category: "writing",
    categories: ["writing"],
    logo: logoUrl("docuwriter.png"),
    url: "https://www.docuwriter.ai/",
    score: 4.3,
    pricing: "Subscription",
    tags: ["Developer docs", "Tests", "Code explanation"],
    description:
      "DocuWriter generates documentation, explanations, and tests from code for developers and product teams.",
  },
  {
    id: "pixlr",
    name: "Pixlr",
    category: "image",
    categories: ["image"],
    logo: logoUrl("pixlr.png"),
    url: "https://www.awin1.com/cread.php?awinmid=65758&awinaffid=2681230",
    score: 4.6,
    pricing: "Freemium",
    tags: ["Photo editor", "Retouching", "Upscaling"],
    description:
      "Pixlr is an AI-enhanced image editor for photo compositing, retouching, background edits, and upscaling.",
  },
  {
    id: "adcreative-ai",
    name: "AdCreative.ai",
    category: "image",
    categories: ["image", "writing"],
    logo: logoUrl("adcreative-ai.png"),
    url: "https://free-trial.adcreative.ai/aqxugdlirjgx",
    score: 4.7,
    pricing: "Free trial",
    tags: ["Ad creatives", "Copy generation", "Brand assets"],
    description:
      "AdCreative.ai helps generate ad visuals, social creatives, and conversion-focused copy for paid marketing teams.",
  },
  {
    id: "logome-ai",
    name: "Logome AI",
    category: "image",
    categories: ["image"],
    logo: logoUrl("logome-ai.png"),
    url: "https://logomeai.partnerlinks.io/eltyr8vncnb8",
    score: 4.5,
    pricing: "Paid export",
    tags: ["Logo design", "Brand kit", "Exports"],
    description:
      "AI logo generator that creates brand-ready logos, variations, customization options, and exports for web, print, and social.",
  },
  {
    id: "promptsref",
    name: "PromptsRef",
    category: "image",
    categories: ["image"],
    logo: logoUrl("promptsref.png"),
    url: "https://midjourneysref.com/?via=gbwebstudio",
    score: 4.5,
    pricing: "Subscription",
    tags: ["Midjourney styles", "Prompt library", "Brand consistency"],
    description:
      "Midjourney style reference library with prompts, examples, and categories to reproduce consistent visual looks.",
  },
  {
    id: "sjinn",
    name: "SJinn",
    category: "image",
    categories: ["image", "video"],
    logo: logoUrl("sjinn.png"),
    url: "https://sjinn.ai",
    score: 4.7,
    pricing: "Subscription",
    tags: ["Image generation", "Video generation", "3D content"],
    description:
      "All-in-one AI agent for generating images, videos, audio, and 3D content from a simple description.",
  },
  {
    id: "brandcrowd-ai-logo",
    name: "BrandCrowd AI Logo Generator",
    category: "image",
    categories: ["image"],
    logo: logoUrl("brandcrowd-ai-logo.png"),
    url: "https://www.brandcrowd.com/ai-logo-generator",
    score: 4.3,
    pricing: "Paid export",
    tags: ["Logo generator", "Templates", "Branding"],
    description:
      "AI logo generator for creating quick brand marks, editable variations, and downloadable visual assets.",
  },
  {
    id: "candyicons",
    name: "CandyIcons",
    category: "image",
    categories: ["image"],
    logo: logoUrl("candyicons.png"),
    url: "https://www.candyicons.com/",
    score: 4.3,
    pricing: "Paid export",
    tags: ["App icons", "Illustrations", "Indie apps"],
    description:
      "CandyIcons generates app icons and polished icon concepts for indie developers, designers, and product builders.",
  },
  {
    id: "design-com",
    name: "Design.com",
    category: "image",
    categories: ["image"],
    logo: logoUrl("design-com.png"),
    url: "https://www.design.com/",
    score: 4.4,
    pricing: "Paid export",
    tags: ["Logo design", "Visual assets", "Small business"],
    description:
      "Design.com provides logo and visual creation tools for small businesses, entrepreneurs, and brand launches.",
  },
  {
    id: "logoai",
    name: "LogoAI",
    category: "image",
    categories: ["image"],
    logo: logoUrl("logoai.png"),
    url: "https://www.logoai.com/",
    score: 4.3,
    pricing: "Paid export",
    tags: ["Logo design", "Brand identity", "Templates"],
    description:
      "LogoAI creates AI-powered logos and lightweight brand identity kits for entrepreneurs and SMBs.",
  },
  {
    id: "media-io-portrait-generator",
    name: "Media.io AI Portrait Generator",
    category: "image",
    categories: ["image"],
    logo: logoUrl("media-io-portrait.png"),
    url: "https://www.media.io/ai-portrait-generator.html",
    score: 4.2,
    pricing: "Freemium",
    tags: ["AI portraits", "Avatars", "Profile photos"],
    description:
      "AI portrait generator that creates stylized profile photos, avatar sets, and creative portraits from simple inputs.",
  },
  {
    id: "vidnoz",
    name: "Vidnoz",
    category: "video",
    categories: ["video"],
    logo: logoUrl("vidnoz.png"),
    url: "https://www.vidnoz.com/pricing.html?a_aid=68fc6f422cf6e?ref=comparateur-ia",
    score: 4.6,
    pricing: "Freemium",
    tags: ["AI avatars", "Text-to-speech", "Templates"],
    description:
      "Vidnoz combines AI avatars, text-to-speech, and video templates for quick marketing, training, and social videos.",
  },
  {
    id: "descript",
    name: "Descript",
    category: "video",
    categories: ["video"],
    logo: logoUrl("descript.png"),
    url: "https://get.descript.com/v53x2mreajr4",
    score: 4.8,
    pricing: "Freemium",
    tags: ["Video editing", "Transcription", "Podcasts"],
    description:
      "All-in-one AI editor for video and podcasts with text-based editing, transcription, overdub workflows, and captions.",
  },
  {
    id: "capcut",
    name: "CapCut",
    category: "video",
    categories: ["video"],
    logo: logoUrl("capcut.png"),
    url: "https://capcutaffiliateprogram.pxf.io/Bnq4EJ",
    score: 4.7,
    pricing: "Freemium",
    tags: ["Social video", "Auto captions", "Templates"],
    description:
      "All-in-one video editor for mobile, desktop, and web with templates, effects, auto captions, and fast social exports.",
  },
  {
    id: "heygen",
    name: "HeyGen",
    category: "video",
    categories: ["video"],
    logo: logoUrl("heygen.png"),
    url: "https://www.heygen.com/?sid=rewardful&via=gb-web-studio",
    score: 4.7,
    pricing: "Subscription",
    tags: ["AI avatars", "Localization", "Training videos"],
    description:
      "AI video platform with avatars to turn scripts into videos, localize in multiple languages, add subtitles, and export social-ready formats.",
  },
  {
    id: "flexclip",
    name: "FlexClip",
    category: "video",
    categories: ["video"],
    logo: logoUrl("flexclip.png"),
    url: "https://www.awin1.com/cread.php?awinmid=90241&awinaffid=2681230&campaign=LinkPrefer",
    score: 4.5,
    pricing: "Freemium",
    tags: ["Browser editor", "Subtitles", "Voiceovers"],
    description:
      "Browser-based video editor with templates and AI features to create videos, add subtitles, generate scripts, and produce voiceovers.",
  },
  {
    id: "anam-ai",
    name: "Anam AI",
    category: "video",
    categories: ["video"],
    logo: logoUrl("anam.png"),
    url: "https://www.anam.ai/",
    score: 4.4,
    pricing: "Usage based",
    tags: ["Real-time avatars", "Video agents", "Product demos"],
    description:
      "Anam AI provides real-time AI video avatars for product teams, marketing teams, and interactive customer experiences.",
  },
  {
    id: "ai-video-translator",
    name: "AI Video Translator",
    category: "video",
    categories: ["video"],
    logo: logoUrl("aivideotranslator.png"),
    url: "https://aivideotranslator.ai/",
    score: 4.4,
    pricing: "Subscription",
    tags: ["Video translation", "Localization", "Creators"],
    description:
      "Automated video translation for creators and marketers who need multilingual subtitles, dubbing, and localized video workflows.",
  },
  {
    id: "waymark",
    name: "Waymark",
    category: "video",
    categories: ["video"],
    logo: logoUrl("waymark.png"),
    url: "https://waymark.com/",
    score: 4.3,
    pricing: "Subscription",
    tags: ["Video ads", "SMB marketing", "Templates"],
    description:
      "Waymark creates AI video ads for SMBs, local agencies, and media sellers who need fast campaign-ready creative.",
  },
  {
    id: "google-veo",
    name: "Google Veo",
    category: "video",
    categories: ["video"],
    logo: logoUrl("veo-google-video.png"),
    url: "https://gemini.google/overview/video-generation/",
    score: 4.7,
    pricing: "Plan dependent",
    tags: ["Text-to-video", "Generative video", "Gemini"],
    description:
      "Google Veo is a text-to-video generation model for producing cinematic clips and creative video concepts from prompts.",
  },
];

const categoryMap = categories.reduce<Record<CategoryId, Category>>((acc, category) => {
  acc[category.id] = category;
  return acc;
}, {} as Record<CategoryId, Category>);

const productMap = products.reduce<Record<string, Product>>((acc, product) => {
  acc[product.id] = product;
  return acc;
}, {});

const editorPickIds = [
  "clickup-ai",
  "agentova-ai",
  "blackbox-ai",
  "emergent-ai",
  "fish-audio",
  "sjinn",
  "adcreative-ai",
  "airia",
].filter((id) => Boolean(productMap[id]));

const categoryInsights: Record<
  CategoryId,
  { features: string[]; bestFor: string[]; cautions: string[] }
> = {
  assistants: {
    features: [
      "Context-aware answers and summarization",
      "Workflow automation and task acceleration",
      "Knowledge retrieval across documents and teams",
    ],
    bestFor: [
      "Teams that want a daily productivity layer",
      "Managers comparing automation and search capabilities",
      "Organizations that care about integrations and governance",
    ],
    cautions: [
      "Check whether the assistant can access the context you actually need.",
      "Review data handling, admin controls, and workspace permissions before rollout.",
    ],
  },
  writing: {
    features: [
      "Drafting, rewriting, and tone adjustment",
      "SEO, translation, and editorial workflows",
      "Templates for repeatable content production",
    ],
    bestFor: [
      "Content, marketing, and support teams",
      "Writers who need faster drafts without losing review control",
      "Businesses comparing AI writing quality and pricing",
    ],
    cautions: [
      "Run human review for factual accuracy, brand voice, and legal claims.",
      "Compare export formats and collaboration features before committing.",
    ],
  },
  image: {
    features: [
      "Prompt-based image generation or editing",
      "Brand, ad, logo, and social asset creation",
      "Export options for web, print, and campaigns",
    ],
    bestFor: [
      "Designers and marketers testing visual concepts quickly",
      "Founders who need simple brand assets",
      "Teams comparing creative output, licensing, and exports",
    ],
    cautions: [
      "Check commercial usage terms and asset ownership before publishing.",
      "Validate that generated visuals match your brand standards.",
    ],
  },
  video: {
    features: [
      "Video generation, editing, avatars, or localization",
      "Captions, voiceover, and social export workflows",
      "Templates for training, ads, and creator content",
    ],
    bestFor: [
      "Creators and marketers producing short-form video",
      "Training teams that need scripts, avatars, or localization",
      "Businesses comparing speed, realism, and editing control",
    ],
    cautions: [
      "Review avatar, voice, and likeness policies before using generated people.",
      "Compare render limits, watermark rules, and export resolution.",
    ],
  },
};

function readRoute(): Route {
  const raw = window.location.hash.replace(/^#\/?/, "");

  if (!raw) return { name: "home" };

  const [section, slug] = raw.split("/");

  if (section === "tool" && slug) return { name: "tool", slug };
  if (section === "transparency") return { name: "transparency" };
  if (section === "submit") return { name: "submit" };

  return { name: "home" };
}

function routeKey(route: Route) {
  return route.name === "tool" ? `${route.name}:${route.slug}` : route.name;
}

function getInitials(name: string) {
  return name
    .replace(/\.ai|AI|\.com/gi, "")
    .split(/\s+|-/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

function getProductColor(id: string) {
  const palette = ["#14b8a6", "#8b5cf6", "#f97316", "#0ea5e9", "#ef4444", "#22c55e"];
  const hash = id.split("").reduce((total, char) => total + char.charCodeAt(0), 0);
  return palette[hash % palette.length];
}

function productCategoryLabel(product: Product) {
  return product.categories.map((id) => categoryMap[id].name).join(" / ");
}

function overviewFor(product: Product) {
  const category = categoryMap[product.category];
  return `${product.name} is a strong ${category.name.toLowerCase()} option for ${product.tags
    .slice(0, 2)
    .map((tag) => tag.toLowerCase())
    .join(" and ")}. ${product.description} Use this page to compare the main use case, pricing signal, strengths, and alternatives before opening the product site.`;
}

function AppShell({ children, route }: { children: React.ReactNode; route: Route }) {
  return (
    <div className="min-h-screen bg-[#fbf8f2] text-stone-950">
      <Header route={route} />
      {children}
      <Footer />
    </div>
  );
}

export default function App() {
  const [route, setRoute] = useState<Route>(() => readRoute());
  const key = routeKey(route);

  useEffect(() => {
    const onHashChange = () => setRoute(readRoute());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [key]);

  useEffect(() => {
    if (route.name === "tool") {
      const product = productMap[route.slug];
      document.title = product
        ? `${product.name} review - Comparateur IA`
        : "Tool not found - Comparateur IA";
      return;
    }

    if (route.name === "transparency") {
      document.title = "Transparency - Comparateur IA";
      return;
    }

    if (route.name === "submit") {
      document.title = "Submit a tool - Comparateur IA";
      return;
    }

    document.title = "Best AI Tools 2026 - Comparateur IA";
  }, [route, key]);

  return (
    <AppShell route={route}>
      {route.name === "tool" ? (
        <ToolPage product={productMap[route.slug]} />
      ) : route.name === "transparency" ? (
        <TransparencyPage />
      ) : route.name === "submit" ? (
        <SubmitPage />
      ) : (
        <HomePage />
      )}
    </AppShell>
  );
}

function Header({ route }: { route: Route }) {
  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-[#fbf8f2]/88 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#/" className="flex items-center gap-3" aria-label="Comparateur IA home">
          <img src="/brand-logo.svg" alt="Comparateur IA logo" className="h-10 w-10 brand-logo-motion" />
          <span className="text-sm font-semibold uppercase tracking-[0.22em] text-stone-950">
            Comparateur IA
          </span>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-stone-600 md:flex">
          <a
            href="#/"
            className="transition hover:text-stone-950"
            aria-current={route.name === "home" ? "page" : undefined}
          >
            Directory
          </a>
          <a
            href="#/transparency"
            className="transition hover:text-stone-950"
            aria-current={route.name === "transparency" ? "page" : undefined}
          >
            Transparency
          </a>
          <a
            href="#/submit"
            className="transition hover:text-stone-950"
            aria-current={route.name === "submit" ? "page" : undefined}
          >
            Submit a tool
          </a>
        </nav>
        <a
          href="#/submit"
          className="rounded-full bg-stone-950 px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-stone-800"
        >
          Add tool
        </a>
      </div>
    </header>
  );
}

function HomePage() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<CategoryId | "all">("all");

  const filteredProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return products.filter((product) => {
      const inCategory = activeCategory === "all" || product.categories.includes(activeCategory);
      if (!inCategory) return false;
      if (!normalized) return true;

      const haystack = [
        product.name,
        product.description,
        product.pricing,
        product.tags.join(" "),
        productCategoryLabel(product),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalized);
    });
  }, [activeCategory, query]);

  const showResults = query.trim().length > 0 || activeCategory !== "all";

  return (
    <main>
      <Hero />
      <EditorPicks />
      <section id="directory" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-stone-500">
              Updated June 2026
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-stone-950 sm:text-5xl">
              AI categories
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-stone-600">
              Search the cloned directory, open every review page, and visit each product with a complete external link.
            </p>
          </div>
          <label className="w-full max-w-xl" htmlFor="tool-search">
            <span className="sr-only">Search AI tools</span>
            <div className="relative">
              <SearchIcon className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-400" />
              <input
                id="tool-search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by name, use case, pricing, or category"
                className="h-14 w-full rounded-full border border-stone-300 bg-white/80 pl-13 pr-5 text-base text-stone-950 outline-none transition focus:border-stone-950 focus:bg-white"
              />
            </div>
          </label>
        </div>

        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter AI categories">
          <CategoryTab
            active={activeCategory === "all"}
            label="All tools"
            onClick={() => setActiveCategory("all")}
          />
          {categories.map((category) => (
            <CategoryTab
              key={category.id}
              active={activeCategory === category.id}
              label={category.name}
              color={category.accent}
              onClick={() => setActiveCategory(category.id)}
            />
          ))}
        </div>

        {showResults ? (
          <div className="mt-12">
            <div className="mb-5 flex items-center justify-between border-b border-stone-200 pb-4">
              <h3 className="text-2xl font-semibold tracking-[-0.03em] text-stone-950">
                {filteredProducts.length} result{filteredProducts.length === 1 ? "" : "s"}
              </h3>
              {(query || activeCategory !== "all") && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setActiveCategory("all");
                  }}
                  className="text-sm font-semibold text-stone-500 transition hover:text-stone-950"
                >
                  Reset
                </button>
              )}
            </div>
            {filteredProducts.length > 0 ? (
              <div className="grid gap-4 lg:grid-cols-2">
                {filteredProducts.map((product, index) => (
                  <ProductRow key={product.id} product={product} index={index} />
                ))}
              </div>
            ) : (
              <div className="border-y border-stone-200 py-12 text-stone-600">
                No tool matched your search. Try a broader use case or category.
              </div>
            )}
          </div>
        ) : (
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {categories.map((category, categoryIndex) => (
              <CategoryBlock key={category.id} category={category} index={categoryIndex} />
            ))}
          </div>
        )}
      </section>
      <PricingAndAbout />
      <FAQ />
    </main>
  );
}

function Hero() {
  const scrollToDirectory = () => {
    document.getElementById("directory")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="relative isolate min-h-[calc(100svh-4rem)] overflow-hidden bg-[#181512] text-white">
      <div className="hero-glow absolute inset-0 opacity-80" aria-hidden="true" />
      <div className="absolute inset-y-0 right-[-12%] hidden w-[62vw] items-center justify-center lg:flex" aria-hidden="true">
        <img src="/brand-logo.svg" alt="" className="hero-logo-plane w-full max-w-[760px] opacity-95" />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#181512] to-transparent" aria-hidden="true" />
      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl items-center px-4 py-24 sm:px-6 lg:px-8">
        <div className="max-w-3xl reveal-up">
          <p className="text-sm font-semibold uppercase tracking-[0.34em] text-white/60">
            Directory plus search engine
          </p>
          <h1 className="mt-6 text-6xl font-semibold tracking-[-0.07em] text-white sm:text-7xl lg:text-8xl">
            Comparateur IA
            <span className="block text-white/70">The best AI tools, in one place</span>
          </h1>
          <p className="mt-8 max-w-2xl text-xl leading-8 text-white/72">
            A curated directory for AI assistants, writing tools, image generators, video AI, and productivity copilots. Compare faster by use case, limitation, pricing, and product link.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={scrollToDirectory}
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-stone-950 transition hover:-translate-y-1 hover:bg-[#f4efe6]"
            >
              Explore tools
            </button>
            <a
              href="#/transparency"
              className="rounded-full border border-white/30 px-6 py-3 text-center text-sm font-semibold text-white transition hover:-translate-y-1 hover:border-white/70"
            >
              Ranking criteria
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function EditorPicks() {
  const picks = editorPickIds.map((id) => productMap[id]).filter(Boolean);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mb-8 flex flex-col gap-3 border-b border-stone-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-stone-500">Editor's picks</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-stone-950 sm:text-4xl">
            Practical picks to open first
          </h2>
        </div>
        <p className="max-w-xl text-stone-600">
          Each pick has a review page, a direct product link, and enough context to compare before leaving the site.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {picks.map((product, index) => (
          <a
            key={product.id}
            href={`#/tool/${product.id}`}
            className="group min-h-64 rounded-[1.75rem] border border-stone-200 bg-white/70 p-5 transition duration-300 hover:-translate-y-1 hover:border-stone-950 hover:bg-white"
            style={{ animationDelay: `${index * 70}ms` }}
          >
            <div className="flex items-center justify-between gap-4">
              <ProductLogo product={product} />
              <span className="rounded-full border border-stone-200 px-3 py-1 text-xs font-semibold text-stone-500">
                {product.score.toFixed(1)}/5
              </span>
            </div>
            <h3 className="mt-8 text-xl font-semibold tracking-[-0.03em] text-stone-950">
              {product.name}
            </h3>
            <p className="mt-3 text-sm leading-6 text-stone-600">{product.description}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-stone-950">
              Read review
              <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-1" />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

function CategoryTab({
  active,
  label,
  color = "#1c1917",
  onClick,
}: {
  active: boolean;
  label: string;
  color?: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
        active
          ? "border-stone-950 bg-stone-950 text-white"
          : "border-stone-200 bg-white/60 text-stone-600 hover:border-stone-950 hover:text-stone-950"
      }`}
    >
      <span
        className="mr-2 inline-block h-2 w-2 rounded-full align-middle"
        style={{ backgroundColor: active ? "#ffffff" : color }}
      />
      {label}
    </button>
  );
}

function CategoryBlock({ category, index }: { category: Category; index: number }) {
  return (
    <section
      className="rounded-[2rem] border border-stone-200 bg-white/70 p-5 transition duration-300 hover:border-stone-300"
      style={{ animationDelay: `${index * 90}ms` }}
    >
      <div className="mb-5 flex items-start gap-4">
        <CategoryMark color={category.accent} />
        <div>
          <h3 className="text-2xl font-semibold tracking-[-0.04em] text-stone-950">{category.name}</h3>
          <p className="mt-2 text-sm leading-6 text-stone-600">{category.intro}</p>
        </div>
      </div>
      <div className="divide-y divide-stone-200">
        {category.productIds.map((id, productIndex) => {
          const product = productMap[id];
          if (!product) return null;
          return <ProductRow key={`${category.id}-${id}`} product={product} index={productIndex} compact />;
        })}
      </div>
    </section>
  );
}

function ProductRow({ product, index, compact = false }: { product: Product; index: number; compact?: boolean }) {
  return (
    <article
      className={`group reveal-list flex gap-4 ${
        compact ? "py-4" : "rounded-[1.4rem] border border-stone-200 bg-white/70 p-4"
      } transition duration-300 hover:-translate-y-0.5 hover:border-stone-950 hover:bg-white`}
      style={{ animationDelay: `${index * 45}ms` }}
    >
      <ProductLogo product={product} />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h4 className="text-base font-semibold text-stone-950">{product.name}</h4>
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-400">
            {product.pricing}
          </span>
        </div>
        <p className="mt-1 text-sm leading-6 text-stone-600">{product.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href={`#/tool/${product.id}`}
            className="rounded-full border border-stone-300 px-3 py-1.5 text-xs font-semibold text-stone-950 transition hover:border-stone-950"
          >
            Review page
          </a>
          <a
            href={product.url}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="rounded-full bg-stone-950 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-stone-800"
          >
            Visit product
          </a>
        </div>
      </div>
    </article>
  );
}

function ProductLogo({ product, size = "md" }: { product: Product; size?: "md" | "lg" }) {
  const [failed, setFailed] = useState(false);
  const color = getProductColor(product.id);
  const sizeClasses = size === "lg" ? "h-20 w-20 rounded-[1.6rem]" : "h-12 w-12 rounded-2xl";
  const textClasses = size === "lg" ? "text-xl" : "text-xs";

  return (
    <div
      className={`${sizeClasses} relative flex shrink-0 items-center justify-center overflow-hidden border border-black/10`}
      style={{ background: `linear-gradient(135deg, ${color}, #111827)` }}
    >
      {!failed ? (
        <img
          src={product.logo}
          alt={`${product.name} logo`}
          className="h-full w-full bg-white object-contain p-2"
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className={`${textClasses} font-bold text-white`}>{getInitials(product.name)}</span>
      )}
    </div>
  );
}

function ToolPage({ product }: { product?: Product }) {
  if (!product) return <NotFoundPage />;

  const category = categoryMap[product.category];
  const insights = categoryInsights[product.category];
  const related = products
    .filter((candidate) => candidate.id !== product.id && candidate.categories.some((id) => product.categories.includes(id)))
    .slice(0, 5);
  const features = [
    `${product.tags[0]} workflows`,
    `${product.tags[1]} support`,
    ...insights.features.slice(0, 2),
  ];
  const bestFor = [
    `${product.tags[0]} teams comparing AI options`,
    ...insights.bestFor.slice(0, 2),
  ];

  return (
    <main>
      <section className="relative isolate overflow-hidden border-b border-stone-200 bg-[#f1eadf]">
        <div className="tool-page-glow absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <a href="#/" className="text-sm font-semibold text-stone-500 transition hover:text-stone-950">
            Back to directory
          </a>
          <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-end">
            <div>
              <div className="flex items-center gap-5">
                <ProductLogo product={product} size="lg" />
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-stone-500">
                    {productCategoryLabel(product)}
                  </p>
                  <h1 className="mt-2 text-5xl font-semibold tracking-[-0.06em] text-stone-950 sm:text-6xl">
                    {product.name}
                  </h1>
                </div>
              </div>
              <p className="mt-8 max-w-3xl text-xl leading-8 text-stone-700">{product.description}</p>
              <div className="mt-8 flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-stone-300 bg-white/60 px-3 py-1.5 text-xs font-semibold text-stone-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a
                  href={product.url}
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  className="rounded-full bg-stone-950 px-6 py-3 text-center text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-stone-800"
                >
                  Visit product
                </a>
                <a
                  href="#/"
                  className="rounded-full border border-stone-300 px-6 py-3 text-center text-sm font-semibold text-stone-950 transition hover:-translate-y-1 hover:border-stone-950"
                >
                  Compare alternatives
                </a>
              </div>
            </div>
            <aside className="border-t border-stone-300 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <dl className="divide-y divide-stone-300 text-sm">
                <FactRow label="Score" value={`${product.score.toFixed(1)} / 5`} />
                <FactRow label="Pricing" value={product.pricing} />
                <FactRow label="Main category" value={category.name} />
                <FactRow label="External link" value={new URL(product.url).hostname.replace("www.", "")} />
              </dl>
              <p className="mt-6 text-sm leading-6 text-stone-600">
                Transparency: some outbound links can be affiliate links. That never changes your price or the ranking logic.
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-18">
        <DetailSection label="Overview" title={`${product.name} review`}>
          <p className="text-lg leading-8 text-stone-700">{overviewFor(product)}</p>
        </DetailSection>

        <DetailSection label="Use cases" title="Best for">
          <ul className="grid gap-3 sm:grid-cols-2">
            {bestFor.map((item) => (
              <CheckItem key={item}>{item}</CheckItem>
            ))}
          </ul>
        </DetailSection>

        <DetailSection label="Features" title="What to compare">
          <ul className="grid gap-3 sm:grid-cols-2">
            {features.map((item) => (
              <CheckItem key={item}>{item}</CheckItem>
            ))}
          </ul>
        </DetailSection>

        <DetailSection label="Limits" title="Points to verify">
          <ul className="grid gap-3 sm:grid-cols-2">
            {insights.cautions.map((item) => (
              <WarningItem key={item}>{item}</WarningItem>
            ))}
            <WarningItem>{`Confirm ${product.name} fits your budget, security needs, and export requirements.`}</WarningItem>
          </ul>
        </DetailSection>

        <DetailSection label="Alternatives" title={`Alternatives to ${product.name}`}>
          <div className="grid gap-4 lg:grid-cols-2">
            {related.map((candidate, index) => (
              <ProductRow key={candidate.id} product={candidate} index={index} />
            ))}
          </div>
        </DetailSection>

        <DetailSection label="FAQ" title="Questions before visiting">
          <div className="divide-y divide-stone-200 border-y border-stone-200">
            <ToolFAQ
              question={`Is ${product.name} free?`}
              answer={`${product.name} is listed with the pricing signal "${product.pricing}". Always verify the current plan limits on the official product site before buying.`}
            />
            <ToolFAQ
              question={`What is ${product.name} best for?`}
              answer={`${product.name} is strongest for ${product.tags.join(", ").toLowerCase()} within the ${category.name.toLowerCase()} category.`}
            />
            <ToolFAQ
              question="Does the visit button open the real product?"
              answer="Yes. Every visit button opens the corresponding official or partner product URL in a new tab."
            />
          </div>
        </DetailSection>
      </section>
    </main>
  );
}

function FactRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[130px_1fr] gap-4 py-4">
      <dt className="font-semibold text-stone-500">{label}</dt>
      <dd className="font-semibold text-stone-950">{value}</dd>
    </div>
  );
}

function DetailSection({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grid gap-6 border-t border-stone-200 py-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-stone-400">{label}</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-stone-950">{title}</h2>
      </div>
      <div>{children}</div>
    </section>
  );
}

function CheckItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3 rounded-2xl border border-stone-200 bg-white/70 p-4 text-sm leading-6 text-stone-700">
      <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
        <CheckIcon className="h-3.5 w-3.5" />
      </span>
      <span>{children}</span>
    </li>
  );
}

function WarningItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3 rounded-2xl border border-stone-200 bg-white/70 p-4 text-sm leading-6 text-stone-700">
      <span className="mt-1 h-5 w-5 shrink-0 rounded-full border border-amber-500 bg-amber-100" />
      <span>{children}</span>
    </li>
  );
}

function ToolFAQ({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="group py-5">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-base font-semibold text-stone-950">
        {question}
        <span className="transition group-open:rotate-45">+</span>
      </summary>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-stone-600">{answer}</p>
    </details>
  );
}

function PricingAndAbout() {
  return (
    <section className="border-y border-stone-200 bg-white/70">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:py-24">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-stone-500">Free tools and pricing</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] text-stone-950">
            Compare pricing signals before you click.
          </h2>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          <article className="border-t border-stone-300 pt-6">
            <h3 className="text-xl font-semibold tracking-[-0.03em] text-stone-950">
              Best free and freemium AI tools
            </h3>
            <p className="mt-3 text-sm leading-6 text-stone-600">
              Freemium entries are highlighted in each review so you can test tools before upgrading.
            </p>
          </article>
          <article className="border-t border-stone-300 pt-6">
            <h3 className="text-xl font-semibold tracking-[-0.03em] text-stone-950">
              Clear pricing comparison
            </h3>
            <p className="mt-3 text-sm leading-6 text-stone-600">
              Product pages show a pricing signal, rating, category, and the official external link.
            </p>
          </article>
          <article className="border-t border-stone-300 pt-6">
            <h3 className="text-xl font-semibold tracking-[-0.03em] text-stone-950">
              One place to compare AI tools
            </h3>
            <p className="mt-3 text-sm leading-6 text-stone-600">
              Categories, reviews, search, alternatives, and outbound links are kept in one simple interface.
            </p>
          </article>
          <article className="border-t border-stone-300 pt-6">
            <h3 className="text-xl font-semibold tracking-[-0.03em] text-stone-950">Clear, fast, free</h3>
            <p className="mt-3 text-sm leading-6 text-stone-600">
              No signup is required. The app works on desktop, tablet, and mobile layouts.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    {
      question: "How are tools picked?",
      answer:
        "Tools are compared on output quality, usability, integrations, pricing clarity, documentation, and security signals.",
    },
    {
      question: "Are some links affiliate links?",
      answer:
        "Yes. Some outbound links can be sponsored or affiliate links. This never changes the user price and does not change the ranking criteria.",
    },
    {
      question: "Can I submit an AI tool?",
      answer:
        "Yes. Use the submit page to share a tool name, category, URL, and short description for review.",
    },
    {
      question: "Do product pages work for every listed tool?",
      answer:
        "Yes. Every listed tool has a local review page plus a visit button that opens the complete external product link.",
    },
  ];

  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <h2 className="text-4xl font-semibold tracking-[-0.05em] text-stone-950">Questions frequentes</h2>
      <div className="mt-8 divide-y divide-stone-200 border-y border-stone-200">
        {faqs.map((faq) => (
          <ToolFAQ key={faq.question} question={faq.question} answer={faq.answer} />
        ))}
      </div>
    </section>
  );
}

function TransparencyPage() {
  const criteria = [
    ["01", "Output quality", "Objective performance on representative use cases for text, image, audio, code, and workflow output."],
    ["02", "Pricing and value", "Useful free plans, clear paid tiers, visible limits, and no misleading pricing."],
    ["03", "Usability and UX", "Onboarding, learning curve, interface quality, mobile support, and accessibility."],
    ["04", "Integrations and API", "Native connectors, API quality, automation possibilities, and ecosystem strength."],
    ["05", "Support and documentation", "Support responsiveness, documentation quality, community, and learning resources."],
    ["06", "Security and compliance", "Hosting, GDPR, AI Act readiness, user data controls, and enterprise options."],
  ];

  return (
    <main>
      <PageHero
        eyebrow="Transparency"
        title="Money does not change the ranking. Quality does."
        text="Reviews, comparisons, and rankings rely on objective criteria so users can understand why a tool appears in the directory."
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {criteria.map(([number, title, text]) => (
            <article key={number} className="rounded-[1.75rem] border border-stone-200 bg-white/70 p-6">
              <p className="text-sm font-semibold text-stone-400">Criterion {number}</p>
              <h2 className="mt-5 text-2xl font-semibold tracking-[-0.04em] text-stone-950">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-stone-600">{text}</p>
            </article>
          ))}
        </div>
        <div className="mt-14 grid gap-8 border-t border-stone-200 pt-10 md:grid-cols-3">
          <PolicyBlock title="Editorial link" text="Standard link inserted to cite a tool, source, or article without financial counterpart." />
          <PolicyBlock title="Affiliate link" text="Commercial link that may generate commission on purchase, with no extra cost to you." />
          <PolicyBlock title="Sponsored content" text="Paid article, featured slot, or promotion that should always be visibly disclosed." />
        </div>
      </section>
    </main>
  );
}

function SubmitPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <main>
      <PageHero
        eyebrow="Submit a tool"
        title="Share an AI tool for review."
        text="Send the product name, URL, category, and a short note. This local form mirrors a directory submission flow for the cloned experience."
      />
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <form
          className="rounded-[2rem] border border-stone-200 bg-white/80 p-6 sm:p-8"
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(true);
          }}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="Tool name" name="tool-name" placeholder="Example AI" />
            <FormField label="Website URL" name="website-url" placeholder="https://example.com" type="url" />
            <label className="sm:col-span-2">
              <span className="text-sm font-semibold text-stone-700">Category</span>
              <select className="mt-2 h-12 w-full rounded-2xl border border-stone-300 bg-white px-4 text-stone-950 outline-none focus:border-stone-950">
                {categories.map((category) => (
                  <option key={category.id}>{category.name}</option>
                ))}
              </select>
            </label>
            <label className="sm:col-span-2">
              <span className="text-sm font-semibold text-stone-700">Why should it be listed?</span>
              <textarea
                required
                rows={5}
                className="mt-2 w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 text-stone-950 outline-none focus:border-stone-950"
                placeholder="Describe the use case, audience, pricing, and what makes it useful."
              />
            </label>
          </div>
          <button
            type="submit"
            className="mt-6 rounded-full bg-stone-950 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-stone-800"
          >
            {submitted ? "Submitted for review" : "Send tool"}
          </button>
          {submitted && (
            <p className="mt-4 text-sm leading-6 text-emerald-700">
              Submission captured locally. Connect this form to your backend to receive real listings.
            </p>
          )}
        </form>
      </section>
    </main>
  );
}

function FormField({
  label,
  name,
  placeholder,
  type = "text",
}: {
  label: string;
  name: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <label>
      <span className="text-sm font-semibold text-stone-700">{label}</span>
      <input
        required
        name={name}
        type={type}
        placeholder={placeholder}
        className="mt-2 h-12 w-full rounded-2xl border border-stone-300 bg-white px-4 text-stone-950 outline-none focus:border-stone-950"
      />
    </label>
  );
}

function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="relative overflow-hidden border-b border-stone-200 bg-[#181512] px-4 py-20 text-white sm:px-6 lg:px-8 lg:py-28">
      <div className="hero-glow absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto max-w-5xl">
        <p className="text-sm font-semibold uppercase tracking-[0.34em] text-white/55">{eyebrow}</p>
        <h1 className="mt-5 text-5xl font-semibold tracking-[-0.06em] sm:text-6xl">{title}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70">{text}</p>
      </div>
    </section>
  );
}

function PolicyBlock({ title, text }: { title: string; text: string }) {
  return (
    <article className="border-t border-stone-300 pt-6">
      <h2 className="text-xl font-semibold tracking-[-0.03em] text-stone-950">{title}</h2>
      <p className="mt-3 text-sm leading-6 text-stone-600">{text}</p>
    </article>
  );
}

function NotFoundPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6 lg:px-8">
      <img src="/brand-logo.svg" alt="Comparateur IA logo" className="mx-auto h-20 w-20" />
      <h1 className="mt-8 text-4xl font-semibold tracking-[-0.05em] text-stone-950">Tool not found</h1>
      <p className="mt-4 text-stone-600">This review page does not exist in the cloned directory.</p>
      <a
        href="#/"
        className="mt-8 inline-flex rounded-full bg-stone-950 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-stone-800"
      >
        Back to directory
      </a>
    </main>
  );
}

function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-[#f1eadf]">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="flex items-center gap-3">
          <img src="/brand-logo.svg" alt="Comparateur IA logo" className="h-10 w-10" />
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-stone-950">Comparateur IA</p>
            <p className="mt-1 text-sm text-stone-500">AI tools directory clone with working review pages.</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-5 text-sm font-semibold text-stone-600">
          <a href="#/" className="hover:text-stone-950">Directory</a>
          <a href="#/transparency" className="hover:text-stone-950">Transparency</a>
          <a href="#/submit" className="hover:text-stone-950">Submit</a>
        </div>
      </div>
    </footer>
  );
}

function CategoryMark({ color }: { color: string }) {
  return (
    <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-stone-950">
      <span className="h-4 w-4 rounded-full" style={{ backgroundColor: color }} />
    </span>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 10h11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="m10.5 5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="m4.5 10.5 3.2 3.2 7.8-8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}