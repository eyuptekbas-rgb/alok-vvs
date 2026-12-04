import {
  AlertTriangle,
  Bath,
  Building2,
  ClipboardList,
  Flame,
  Gauge,
  Heater,
  Layers,
  Search,
  ShieldCheck,
  Waves,
  Wind,
  Wrench,
  type LucideProps,
} from "lucide-react";
import type { ServiceIcon as IconName } from "@/content/services";

const map: Record<IconName, React.ComponentType<LucideProps>> = {
  wrench: Wrench,
  bath: Bath,
  pipe: Waves,
  heat: Heater,
  floor: Layers,
  pump: Wind,
  flame: Flame,
  gauge: Gauge,
  alert: AlertTriangle,
  shield: ShieldCheck,
  search: Search,
  building: Building2,
  file: ClipboardList,
};

export function ServiceIcon({ name, ...props }: { name: IconName } & LucideProps) {
  const Icon = map[name];
  return <Icon aria-hidden="true" strokeWidth={1.75} {...props} />;
}
