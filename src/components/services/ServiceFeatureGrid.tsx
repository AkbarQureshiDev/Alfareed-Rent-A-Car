"use client";

import type { ServiceFeature } from "@/types";
import { IconCard } from "@/components/ui/IconCard";
import { Reveal } from "@/components/ui/Reveal";

type ServiceFeatureGridProps = {
  items: ServiceFeature[];
};

export function ServiceFeatureGrid({ items }: ServiceFeatureGridProps) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => (
        <Reveal key={item.title} delay={Math.min(index, 5) * 80}>
          <IconCard icon={item.icon} title={item.title} text={item.text} />
        </Reveal>
      ))}
    </div>
  );
}
