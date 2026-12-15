"use client";

import { Check, Save, Undo } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface SaveDiscardBarProps {
  isDirty: boolean;
  onSave: () => void;
  onDiscardClick: () => void;
}

export function SaveDiscardBar({
  isDirty,
  onSave,
  onDiscardClick,
}: SaveDiscardBarProps) {
  return (
    <div className="flex items-center gap-1.5">
      {isDirty ? (
        <Badge
          variant="outline"
          className="hidden border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400 xl:inline-flex"
        >
          Unsaved changes
        </Badge>
      ) : null}

      <Button
        type="button"
        variant="ghost"
        size="sm"
        disabled={!isDirty}
        onClick={onDiscardClick}
        className="h-8 gap-1.5 px-2.5 text-xs"
      >
        <Undo className="h-3.5 w-3.5" />
        <span className="hidden md:inline">Discard</span>
      </Button>

      <Button
        type="button"
        size="sm"
        disabled={!isDirty}
        onClick={onSave}
        className="h-8 gap-1.5 bg-indigo-600 px-3 text-xs text-white hover:bg-indigo-700 disabled:opacity-50"
      >
        {isDirty ? (
          <Save className="h-3.5 w-3.5" />
        ) : (
          <Check className="h-3.5 w-3.5" />
        )}
        <span>{isDirty ? "Save" : "Saved"}</span>
      </Button>
    </div>
  );
}

