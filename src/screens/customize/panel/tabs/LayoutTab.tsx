"use client";

import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import {
  BarChart3,
  LayoutGrid,
  Lock,
  Mail,
  MessageSquareQuote,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { SectionCard } from "@/components/common/SectionCard";
import {
  useHydrated,
  useThemeActions,
  useThemeConfig,
} from "@/store/theme-config/hooks";
import type { SectionId } from "@/types/theme-config";
import { LayoutSectionRow, type SectionRowMeta } from "./LayoutSectionRow";
import { SectionExtrasEditor } from "./SectionExtrasEditor";

const SECTION_META: Record<SectionId, SectionRowMeta> = {
  hero: {
    title: "Hero Showcase",
    subtitle: "Banner or multi-slide carousel",
    icon: Sparkles,
  },
  uspBar: {
    title: "Trust / USP Bar",
    subtitle: "Shipping & craft guarantees",
    icon: ShieldCheck,
  },
  collections: {
    title: "Collections Grid",
    subtitle: "4 curated category cards",
    icon: LayoutGrid,
  },
  featuredProducts: {
    title: "Featured Products",
    subtitle: "Curated responsive product grid",
    icon: ShoppingBag,
  },
  promoStats: {
    title: "Studio Metrics",
    subtitle: "Animated counters & story",
    icon: BarChart3,
  },
  testimonials: {
    title: "Testimonials",
    subtitle: "Verified customer reviews",
    icon: MessageSquareQuote,
  },
  newsletter: {
    title: "Newsletter Signup",
    subtitle: "Seasonal journal subscription",
    icon: Mail,
  },
};

function FixedAnchorRow({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-dashed border-border bg-muted/30 px-3 py-2 text-xs text-muted-foreground">
      <span>{label}</span>
      <span className="inline-flex items-center gap-1 text-[11px]">
        <Lock className="h-3 w-3" />
        Pinned
      </span>
    </div>
  );
}

export function LayoutTab() {
  const hydrated = useHydrated();
  const config = useThemeConfig();
  const { reorderSections } = useThemeActions();

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const moveByOffset = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= config.sectionOrder.length) return;
    reorderSections(arrayMove(config.sectionOrder, index, target));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = config.sectionOrder.indexOf(active.id as SectionId);
    const newIndex = config.sectionOrder.indexOf(over.id as SectionId);
    if (oldIndex === -1 || newIndex === -1) return;

    reorderSections(arrayMove(config.sectionOrder, oldIndex, newIndex));
  };

  return (
    <div className="space-y-4">
      <SectionCard
        title="Storefront Section Order"
        description="Drag or use arrows to reorder sections between header and footer."
      >
        <div className="space-y-2">
          <FixedAnchorRow label="Announcement & Store Header" />

          {hydrated ? (
            <DndContext
              id="sections-dnd"
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={config.sectionOrder}
                strategy={verticalListSortingStrategy}
              >
                <div className="space-y-1.5">
                  {config.sectionOrder.map((id, index) => (
                    <LayoutSectionRow
                      key={id}
                      id={id}
                      meta={SECTION_META[id]}
                      enabled={config[id].enabled}
                      isFirst={index === 0}
                      isLast={index === config.sectionOrder.length - 1}
                      onMove={(delta) => moveByOffset(index, delta)}
                    />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          ) : null}

          <FixedAnchorRow label="Store Footer" />
        </div>
      </SectionCard>

      <SectionExtrasEditor />
    </div>
  );
}
