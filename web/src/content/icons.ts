import {
  Activity,
  Brain,
  Droplets,
  Heart,
  Leaf,
  Shield,
  Sparkles,
  TrendingUp,
  Zap,
  type LucideIcon,
} from "lucide-react";

// Maps the CMS `icon` string (studio/schemaTypes/program.ts) to a Lucide component.
const iconMap: Record<string, LucideIcon> = {
  activity: Activity,
  "trending-up": TrendingUp,
  droplets: Droplets,
  heart: Heart,
  sparkles: Sparkles,
  brain: Brain,
  leaf: Leaf,
  shield: Shield,
  zap: Zap,
};

export const iconFor = (name?: string): LucideIcon => iconMap[name ?? ""] ?? Activity;
