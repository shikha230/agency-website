import {
  AppWindow,
  BarChart3,
  Bot,
  CloudCog,
  Code2,
  Gauge,
  Globe2,
  Layers3,
  Megaphone,
  Network,
  PenTool,
  Search,
  Share2,
  Sparkles,
  Workflow,
} from "lucide-react";

const icons = {
  app: AppWindow,
  bot: Bot,
  chart: BarChart3,
  cloud: CloudCog,
  code: Code2,
  gauge: Gauge,
  globe: Globe2,
  layers: Layers3,
  megaphone: Megaphone,
  network: Network,
  pen: PenTool,
  search: Search,
  share: Share2,
  sparkles: Sparkles,
  workflow: Workflow,
};

export default function ServiceIcon({ name, className = "h-6 w-6" }) {
  const Icon = icons[name] || Sparkles;
  return <Icon aria-hidden="true" className={className} strokeWidth={1.7} />;
}
