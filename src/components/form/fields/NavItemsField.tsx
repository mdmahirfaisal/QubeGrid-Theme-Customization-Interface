"use client";

import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { validateUrlHint } from "@/lib/validation";
import type { NavItem } from "@/types/theme-config";

const MAX_NAV_ITEMS = 6;

interface NavItemsFieldProps {
  items: NavItem[];
  onChange: (items: NavItem[], coalesceKey?: string) => void;
}

export function NavItemsField({ items, onChange }: NavItemsFieldProps) {
  const handleAdd = () => {
    if (items.length >= MAX_NAV_ITEMS) return;
    const nextItem: NavItem = {
      id: `nav-${Date.now()}`,
      label: `Link ${items.length + 1}`,
      href: "#",
    };
    onChange([...items, nextItem]);
  };

  const handleUpdate = (
    index: number,
    patch: Partial<NavItem>,
    field: "label" | "href"
  ) => {
    const next = items.map((item, i) =>
      i === index ? { ...item, ...patch } : item
    );
    onChange(next, `header.nav.${items[index].id}.${field}`);
  };

  const handleRemove = (index: number) => {
    onChange(items.filter((_, i) => i !== index));
  };

  const handleMove = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    onChange(next);
  };

  return (
    <div className="space-y-2.5">
      {items.length === 0 ? (
        <p className="rounded-md border border-dashed border-border p-3 text-center text-xs text-muted-foreground">
          No navigation links yet. Add up to {MAX_NAV_ITEMS} links.
        </p>
      ) : (
        <div className="space-y-2">
          {items.map((item, index) => {
            const urlError = validateUrlHint(item.href);
            return (
              <div
                key={item.id}
                className="space-y-1.5 rounded-md border border-border bg-muted/20 p-2.5"
              >
                <div className="flex items-center gap-1.5">
                  <Input
                    value={item.label}
                    maxLength={40}
                    placeholder="Menu label"
                    aria-label={`Navigation item ${index + 1} label`}
                    onChange={(e) =>
                      handleUpdate(index, { label: e.target.value }, "label")
                    }
                    className="h-8 flex-1 text-xs"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    disabled={index === 0}
                    aria-label="Move link up"
                    onClick={() => handleMove(index, -1)}
                    className="h-8 w-7 shrink-0"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    disabled={index === items.length - 1}
                    aria-label="Move link down"
                    onClick={() => handleMove(index, 1)}
                    className="h-8 w-7 shrink-0"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={`Remove ${item.label || "link"}`}
                    onClick={() => handleRemove(index)}
                    className="h-8 w-7 shrink-0 text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>

                <Input
                  value={item.href}
                  placeholder="#section or https://..."
                  aria-label={`Navigation item ${index + 1} URL`}
                  aria-invalid={Boolean(urlError)}
                  onChange={(e) =>
                    handleUpdate(index, { href: e.target.value }, "href")
                  }
                  className="h-7 font-mono text-[11px]"
                />
                {urlError ? (
                  <p className="text-[11px] text-destructive">{urlError}</p>
                ) : null}
              </div>
            );
          })}
        </div>
      )}

      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={items.length >= MAX_NAV_ITEMS}
        onClick={handleAdd}
        className="h-8 w-full gap-1.5 text-xs"
      >
        <Plus className="h-3.5 w-3.5" />
        Add menu item ({items.length}/{MAX_NAV_ITEMS})
      </Button>
    </div>
  );
}

