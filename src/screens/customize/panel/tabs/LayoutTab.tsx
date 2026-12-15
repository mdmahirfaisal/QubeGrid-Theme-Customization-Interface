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
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  BarChart3,
  GripVertical,
  LayoutGrid,
  Lock,
  Mail,
  MessageSquareQuote,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { SectionCard } from "@/components/common/SectionCard";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  useHydrated,
  useThemeActions,
  useThemeConfig,
} from "@/store/theme-config/hooks";
import type { SectionId } from "@/types/theme-config";
import { SectionExtrasEditor } from "./SectionExtrasEditor";

const SECTION_META: Record<
  SectionId,
  { title: string; subtitle: string; icon: typeof Sparkles }
> = {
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

function SortableSectionRow({
  id,
  enabled,
}: {
  id: SectionId;
  enabled: boolean;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const meta = SECTION_META[id];
  const Icon = meta.icon;

  return (
    <div
      ref={setNodeRef}
      data-testid={`layout-row-${id}`}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
      className={cn(
        "flex items-center gap-2.5 rounded-lg border border-border bg-background p-2.5 transition-shadow",
        isDragging && "z-10 border-indigo-500/60 shadow-md"
      )}
    >
      <button
        type="button"
        aria-label={`Drag to reorder ${meta.title}`}
        {...attributes}
        {...listeners}
        className="cursor-grab touch-none rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground active:cursor-grabbing"
      >
        <GripVertical className="h-4 w-4" />
      </button>

      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-muted text-foreground">
        <Icon className="h-3.5 w-3.5" />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium">{meta.title}</p>
        <p className="truncate text-[10px] text-muted-foreground">
          {meta.subtitle}
        </p>
      </div>

      <Badge variant={enabled ? "secondary" : "outline"} className="text-[10px]">
        {enabled ? "Visible" : "Hidden"}
      </Badge>
    </div>
  );
}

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

  const isEnabled = (id: SectionId) => config[id].enabled;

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
        description="Drag sections to reorder how they stack between header and footer."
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
                  {config.sectionOrder.map((id) => (
                    <SortableSectionRow
                      key={id}
                      id={id}
                      enabled={isEnabled(id)}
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
