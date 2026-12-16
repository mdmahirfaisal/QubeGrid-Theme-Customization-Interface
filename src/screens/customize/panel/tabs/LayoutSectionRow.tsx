"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { ArrowDown, ArrowUp, GripVertical, type LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { SectionId } from "@/types/theme-config";

export interface SectionRowMeta {
  title: string;
  subtitle: string;
  icon: LucideIcon;
}

interface LayoutSectionRowProps {
  id: SectionId;
  meta: SectionRowMeta;
  enabled: boolean;
  isFirst: boolean;
  isLast: boolean;
  onMove: (direction: -1 | 1) => void;
}

export function LayoutSectionRow({
  id,
  meta,
  enabled,
  isFirst,
  isLast,
  onMove,
}: LayoutSectionRowProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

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
        "flex items-center gap-2 rounded-lg border border-border bg-background p-2 transition-shadow",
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
        <p className="truncate text-xs font-medium">{meta.title}</p>
        <p className="truncate text-[10px] text-muted-foreground">
          {meta.subtitle}
        </p>
      </div>

      <Badge
        variant={enabled ? "secondary" : "outline"}
        className="hidden text-[10px] sm:inline-flex"
      >
        {enabled ? "Visible" : "Hidden"}
      </Badge>

      <div className="flex shrink-0 items-center">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          disabled={isFirst}
          aria-label={`Move ${meta.title} up`}
          onClick={() => onMove(-1)}
          className="h-7 w-6"
        >
          <ArrowUp className="h-3 w-3" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          disabled={isLast}
          aria-label={`Move ${meta.title} down`}
          onClick={() => onMove(1)}
          className="h-7 w-6"
        >
          <ArrowDown className="h-3 w-3" />
        </Button>
      </div>
    </div>
  );
}

