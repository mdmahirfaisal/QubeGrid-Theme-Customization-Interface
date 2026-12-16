"use client";

import { FlaskConical } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface TestConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}

export function TestConfirmDialog({
  open,
  onOpenChange,
  onConfirm,
}: TestConfirmDialogProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2">
            <FlaskConical className="h-4 w-4 text-indigo-600" />
            Run Live Automated UI Test Suite?
          </AlertDialogTitle>
          <AlertDialogDescription>
            This runner will visibly walk through all tabs, update theme colors,
            storefront dark mode, hero carousel, product picker, footer links,
            layout order, mobile preview reflow, and undo/redo assertions in
            real time—then automatically restore your current theme when done.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            className="bg-indigo-600 text-white hover:bg-indigo-700"
          >
            Start Automated Test
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

