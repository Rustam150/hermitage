import {
  Sofa,
  UtensilsCrossed,
  Flame,
  BedDouble,
  MapPin,
  Truck,
  LayoutGrid,
  CreditCard,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const icons: Record<string, LucideIcon> = {
  sofa: Sofa,
  utensils: UtensilsCrossed,
  flame: Flame,
  bed: BedDouble,
  mapPin: MapPin,
  truck: Truck,
  layout: LayoutGrid,
  creditCard: CreditCard,
};

type Props = {
  name: keyof typeof icons | string;
  className?: string;
  strokeWidth?: number;
};

export function CategoryIcon({ name, className, strokeWidth = 1.75 }: Props) {
  const Icon = icons[name] ?? Sofa;
  return (
    <Icon
      className={cn("text-[var(--accent)]", className)}
      strokeWidth={strokeWidth}
      aria-hidden
    />
  );
}
