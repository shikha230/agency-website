import {
  AppWindow,
  BarChart3,
  Bot,
  CloudCog,
  Code2,
  Flag,
  Gauge,
  Globe2,
  Layers3,
  Link2,
  MapPin,
  Megaphone,
  Network,
  PenTool,
  Search,
  Share2,
  ShoppingBag,
  Sparkles,
  Workflow,
  Wrench,
} from "lucide-react";

const icons = {
  app: AppWindow,
  bot: Bot,
  chart: BarChart3,
  cloud: CloudCog,
  code: Code2,
  flag: Flag,
  gauge: Gauge,
  globe: Globe2,
  layers: Layers3,
  link: Link2,
  mapPin: MapPin,
  megaphone: Megaphone,
  network: Network,
  pen: PenTool,
  search: Search,
  share: Share2,
  shoppingBag: ShoppingBag,
  sparkles: Sparkles,
  workflow: Workflow,
  wrench: Wrench,
};

export default function ServiceIcon({ name, className = "h-6 w-6" }) {
  const Icon = icons[name] || Sparkles;
  return <Icon aria-hidden="true" className={className} strokeWidth={1.7} />;
}
