"use client";

import React from "react"

import { useRef, useState, useCallback } from "react";
import {
  Upload,
  Star,
  Trash2,
  GripVertical,
  ImageIcon,
  FileText,
  Video,
  Link2,
  Info,
} from "lucide-react";
import { usePublishStore } from "@/lib/publish-store";
import { StepActions } from "./step-actions";

export function Step4Photos() {
  const { formData, updateForm } = usePublishStore();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFiles = useCallback(
    (files: FileList | null) => {
      if (!files) return;
      const newPhotos = Array.from(files).map((file) => ({
        id: crypto.randomUUID(),
        name: file.name.replace(/\.[^/.]+$/, ""),
        url: URL.createObjectURL(file),
      }));
      updateForm({
        photos: [...formData.photos, ...newPhotos].slice(0, 30),
      });
    },
    [formData.photos, updateForm]
  );

  const removePhoto = (id: string) => {
    updateForm({ photos: formData.photos.filter((p) => p.id !== id) });
  };

  const makeCover = (id: string) => {
    const photo = formData.photos.find((p) => p.id === id);
    if (!photo) return;
    updateForm({
      photos: [photo, ...formData.photos.filter((p) => p.id !== id)],
    });
  };

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      handleFiles(e.dataTransfer.files);
    },
    [handleFiles]
  );

  return (
    <div>
      <h2 className="mb-2 text-2xl font-bold text-[#0B1520]">
        Photos de votre bien
      </h2>
      <p className="mb-6 text-sm text-[#6B7280]">
        Minimum 5 photos requises (maximum 30). Des photos de qualité
        augmentent les chances de vente.
      </p>

      {/* Upload zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`mb-6 flex h-[200px] cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-[3px] border-dashed transition-all duration-200 ${
          isDragging
            ? "border-[#2adfb2] bg-[#2adfb2]/15"
            : "border-[#2adfb2]/40 bg-[#2adfb2]/5 hover:bg-[#2adfb2]/10"
        }`}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") fileInputRef.current?.click();
        }}
      >
        <Upload className="h-8 w-8 text-[#2adfb2]" />
        <div className="text-center">
          <p className="text-sm font-semibold text-[#0B1520]">
            Glissez vos photos ici
          </p>
          <p className="text-xs text-[#6B7280]">
            ou cliquez pour sélectionner
          </p>
        </div>
        <p className="text-xs text-[#9CA3AF]">
          Formats : JPG, PNG, WEBP - Taille max : 10 MB / photo
        </p>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          onChange={(e) => handleFiles(e.target.files)}
          className="hidden"
        />
      </div>

      {/* Photo grid */}
      {formData.photos.length > 0 && (
        <div className="mb-6">
          <p className="mb-3 text-sm font-medium text-[#6B7280]">
            Photos uploadées ({formData.photos.length}/30) :
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {formData.photos.map((photo, idx) => (
              <div
                key={photo.id}
                className="group relative overflow-hidden rounded-xl border-2 border-[#E5E7EB] transition-all hover:border-[#2adfb2]"
              >
                <div className="aspect-square bg-[#F3F4F6]">
                  <img
                    src={photo.url || "/placeholder.svg"}
                    alt={photo.name}
                    className="h-full w-full object-cover"
                    crossOrigin="anonymous"
                  />
                </div>

                {/* Cover badge */}
                {idx === 0 && (
                  <div className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-[#f59e0b] px-2 py-0.5">
                    <Star className="h-3 w-3 text-white" fill="white" />
                    <span className="text-[10px] font-bold text-white">
                      Couv.
                    </span>
                  </div>
                )}

                {/* Actions overlay */}
                <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                  {idx !== 0 && (
                    <button
                      type="button"
                      onClick={() => makeCover(photo.id)}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#f59e0b] transition hover:bg-white"
                      aria-label="Définir comme couverture"
                    >
                      <Star className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => removePhoto(photo.id)}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#ef4444] transition hover:bg-white"
                    aria-label="Supprimer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <p className="truncate px-2 py-1.5 text-xs text-[#6B7280]">
                  {photo.name}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-3 flex gap-2 rounded-xl border-l-[3px] border-[#f59e0b] bg-[#FFFBEB] p-3">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#f59e0b]" />
            <p className="text-xs text-[#92400e]">
              La 1ère photo sera la photo de couverture. Survolez une photo pour
              la définir comme couverture ou la supprimer.
            </p>
          </div>
        </div>
      )}

      {/* Plan 2D/3D */}
      <div className="mb-6 border-t border-[#E5E7EB] pt-6">
        <h3 className="mb-3 text-base font-semibold text-[#0B1520]">
          Plan 2D/3D{" "}
          <span className="font-normal text-[#9CA3AF]">(optionnel)</span>
        </h3>
        <div className="flex h-[100px] cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#E5E7EB] bg-[#F9FAFB] transition-colors hover:border-[#2adfb2]/40 hover:bg-[#2adfb2]/5">
          <FileText className="h-5 w-5 text-[#9CA3AF]" />
          <span className="text-sm text-[#6B7280]">
            Upload plan (PDF, PNG, JPG)
          </span>
        </div>
      </div>

      {/* Virtual tour + Video */}
      <div className="border-t border-[#E5E7EB] pt-6">
        <h3 className="mb-4 text-base font-semibold text-[#0B1520]">
          Visite virtuelle & Vidéo{" "}
          <span className="font-normal text-[#9CA3AF]">(optionnel)</span>
        </h3>
        <div className="flex flex-col gap-4">
          <div>
            <label
              htmlFor="virtualTour"
              className="mb-1.5 flex items-center gap-2 text-sm font-medium text-[#4B5563]"
            >
              <Link2 className="h-4 w-4" />
              URL Matterport / 360°
            </label>
            <input
              id="virtualTour"
              type="url"
              value={formData.virtualTourUrl}
              onChange={(e) => updateForm({ virtualTourUrl: e.target.value })}
              placeholder="https://my.matterport.com/..."
              className="h-12 w-full rounded-xl border-2 border-[#E5E7EB] bg-white px-4 text-base text-[#0B1520] placeholder:text-[#9CA3AF] transition-all duration-200 focus:border-[#2adfb2] focus:shadow-[0_0_0_3px_rgba(42,223,178,0.1)] focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="video"
              className="mb-1.5 flex items-center gap-2 text-sm font-medium text-[#4B5563]"
            >
              <Video className="h-4 w-4" />
              Vidéo YouTube / Vimeo
            </label>
            <input
              id="video"
              type="url"
              value={formData.videoUrl}
              onChange={(e) => updateForm({ videoUrl: e.target.value })}
              placeholder="https://youtube.com/watch?v=..."
              className="h-12 w-full rounded-xl border-2 border-[#E5E7EB] bg-white px-4 text-base text-[#0B1520] placeholder:text-[#9CA3AF] transition-all duration-200 focus:border-[#2adfb2] focus:shadow-[0_0_0_3px_rgba(42,223,178,0.1)] focus:outline-none"
            />
          </div>
        </div>
      </div>

      <StepActions />
    </div>
  );
}
