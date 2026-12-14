"use client";

import React, { useRef, useState } from "react";
import { LuImagePlus, LuLoader, LuScanText, LuX } from "react-icons/lu";

type UserInfo = {
  name: string;
  email: string;
  phone: string;
};

type Props = {
  userInfo: UserInfo | null;
  disabled?: boolean;
  onExtracted: (text: string) => void;
  onNeedLogin: () => void; 
};

const MAX_BYTES = 4.5 * 1024 * 1024;

async function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Could not read this image."));
    reader.readAsDataURL(file);
  });
}

const HandwritingUpload: React.FC<Props> = ({
  userInfo,
  disabled,
  onExtracted,
  onNeedLogin,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const [extracting, setExtracting] = useState(false);
  const [error, setError] = useState("");
  const [successHint, setSuccessHint] = useState("");

  const clearImage = () => {
    setPreview(null);
    setFileName("");
    setError("");
    setSuccessHint("");
    if (inputRef.current) inputRef.current.value = "";
  };

  const handlePick = async (file: File | null) => {
    setError("");
    setSuccessHint("");
    if (!file) return;

    if (!file.type.match(/^image\/(jpeg|jpg|png|webp)$/i)) {
      setError("Please upload a JPG, PNG, or WEBP photo.");
      return;
    }
    if (file.size > MAX_BYTES) {
      setError("Photo is too large. Use a clearer photo under ~4.5MB.");
      return;
    }

    try {
      const dataUrl = await fileToDataUrl(file);
      setPreview(dataUrl);
      setFileName(file.name);
    } catch {
      setError("Could not open this image. Try another photo.");
    }
  };

  const handleExtract = async () => {
    if (!userInfo) {
      onNeedLogin();
      return;
    }
    if (!preview) {
      setError("Choose a handwriting photo first.");
      return;
    }

    setExtracting(true);
    setError("");
    setSuccessHint("");

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/writing/ocr`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mysqlUserId: Number(userInfo.phone),
            name: userInfo.name,
            email: userInfo.email,
            phone: userInfo.phone,
            imageBase64: preview,
            mimeType: preview.slice(5, preview.indexOf(";")),
          }),
        },
      );

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Failed to extract text.");
      }

      const text = String(data.text || "").trim();
      if (!text) {
        throw new Error("No text found. Try a clearer, brighter photo.");
      }

      onExtracted(text);
      setSuccessHint(
        "Text extracted. Please check and edit below, then Submit for evaluation. Photo is not saved.",
      );
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to extract text.";
      setError(message);
    } finally {
      setExtracting(false);
    }
  };

  return (
    <div className="bg-background border border-border rounded-xl p-4 mb-4">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <h2 className="text-sm font-semibold text-foreground">
            Upload handwriting photo
          </h2>
          <p className="text-[13px] text-muted font-medium mt-1">
            Take a clear photo of your handwritten answer. We extract the text
            for you—then you can edit and submit. Image is not stored.
          </p>
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        capture="environment"
        className="hidden"
        disabled={disabled || extracting}
        onChange={(e) => handlePick(e.target.files?.[0] || null)}
      />

      {!preview ? (
        <button
          type="button"
          disabled={disabled || extracting}
          onClick={() => inputRef.current?.click()}
          className="w-full flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border bg-surface hover:border-primary/40 hover:bg-primary-soft/40 transition-colors py-8 px-4"
        >
          <span className="w-12 h-12 rounded-xl bg-primary-soft text-primary flex items-center justify-center">
            <LuImagePlus className="text-2xl" />
          </span>
          <span className="text-[15px] font-bold text-foreground">
            Choose photo or take picture
          </span>
          <span className="text-[12px] text-muted font-medium">
            JPG, PNG, WEBP · max ~4.5MB · good light, flat page
          </span>
        </button>
      ) : (
        <div className="space-y-3">
          <div className="relative rounded-xl overflow-hidden border border-border bg-surface">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={preview}
              alt="Handwriting preview"
              className="w-full max-h-56 object-contain bg-background"
            />
            <button
              type="button"
              onClick={clearImage}
              disabled={extracting}
              className="absolute top-2 right-2 w-8 h-8 rounded-lg bg-surface/95 border border-border text-foreground flex items-center justify-center"
              aria-label="Remove photo"
            >
              <LuX />
            </button>
          </div>
          <p className="text-[12px] text-muted font-medium truncate">
            {fileName}
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={extracting}
              className="px-4 py-2.5 rounded-xl border border-border bg-surface text-foreground text-sm font-semibold hover:border-primary/40 transition-colors"
            >
              Change photo
            </button>
            <button
              type="button"
              onClick={handleExtract}
              disabled={extracting || disabled}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-bold transition-colors disabled:opacity-60"
            >
              {extracting ? (
                <>
                  <LuLoader className="animate-spin text-base" />
                  Reading handwriting…
                </>
              ) : (
                <>
                  <LuScanText className="text-base" />
                  Extract text
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {error && (
        <p className="mt-3 text-sm text-red-600 font-medium bg-red-50 border border-red-100 rounded-lg px-3 py-2">
          {error}
        </p>
      )}
      {successHint && (
        <p className="mt-3 text-sm text-live font-medium bg-live-soft border border-live/20 rounded-lg px-3 py-2">
          {successHint}
        </p>
      )}
    </div>
  );
};

export default HandwritingUpload;
