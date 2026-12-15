"use client";

import { ImageOff, Upload, X } from "lucide-react";
import { useRef, useState, type ChangeEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { downscaleImageFile } from "@/lib/image";
import { FieldShell } from "../FieldShell";

interface ImageFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  helperText?: string;
  error?: string;
}

export function ImageField({
  id,
  label,
  value,
  onChange,
  placeholder = "https://images.example.com/banner.jpg",
  helperText,
  error,
}: ImageFieldProps) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const trimmed = value.trim();
  const isDataUrl = trimmed.startsWith("data:image/");
  const showPreview = Boolean(trimmed) && failedUrl !== trimmed;

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setUploading(true);
    try {
      const dataUrl = await downscaleImageFile(file);
      onChange(dataUrl);
      toast.success("Image ready in live preview.");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to process image."
      );
    } finally {
      setUploading(false);
    }
  };

  return (
    <FieldShell id={id} label={label} helperText={helperText} error={error}>
      <div className="space-y-2">
        <div className="flex items-center gap-1.5">
          <Input
            id={id}
            type="text"
            value={isDataUrl ? "" : value}
            placeholder={isDataUrl ? "Uploaded local image (data URL)" : placeholder}
            onChange={(e) => onChange(e.target.value)}
            aria-invalid={Boolean(error)}
            className="h-9 flex-1 font-mono text-xs"
          />

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            aria-hidden="true"
          />

          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={uploading}
            onClick={() => fileInputRef.current?.click()}
            className="h-9 shrink-0 gap-1.5 px-2.5 text-xs"
          >
            <Upload className="h-3.5 w-3.5" />
            <span>{uploading ? "..." : "Upload"}</span>
          </Button>

          {trimmed ? (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={`Clear ${label}`}
              onClick={() => onChange("")}
              className="h-9 w-8 shrink-0"
            >
              <X className="h-4 w-4" />
            </Button>
          ) : null}
        </div>

        {trimmed ? (
          <div className="relative flex h-24 w-full items-center justify-center overflow-hidden rounded-md border border-border bg-muted/40">
            {showPreview ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={trimmed}
                alt={`${label} preview`}
                onError={() => setFailedUrl(trimmed)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <ImageOff className="h-4 w-4" />
                <span>Could not load image preview</span>
              </div>
            )}
          </div>
        ) : null}
      </div>
    </FieldShell>
  );
}
