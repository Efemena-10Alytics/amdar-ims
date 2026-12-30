"use client";

import { useEffect, useRef } from "react";

const driveUrl = (id: string, page: "preview" | "view") =>
  `https://drive.google.com/file/d/${id}/${page}`;

export interface VideoSelection {
  id: string;
  title: string;
}

export default function VideoDialog({
  video,
  onClose,
}: {
  video: VideoSelection;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label="Success story video"
      onCancel={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
      className="m-auto w-full max-w-[min(980px,94vw)] bg-transparent text-[#e9f3f5] backdrop:bg-[#010a0c]/88 backdrop:backdrop-blur-[10px]"
    >
      <div className="relative mt-[58px]">
        <button
          type="button"
          aria-label="Close video"
          onClick={onClose}
          className="absolute -top-[54px] right-0 size-11 rounded-full bg-white/10 text-[20px] text-white"
        >
          ✕
        </button>
        <div className="overflow-hidden rounded-[26px] bg-black shadow-[0_0_0_1px_rgb(255_255_255/0.15),0_40px_90px_rgb(0_0_0/0.7)]">
          <div className="relative aspect-video bg-black">
            <iframe
              src={driveUrl(video.id, "preview")}
              title="Success story video"
              allow="autoplay; fullscreen"
              className="absolute inset-0 size-full"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#04181d] px-[18px] py-3.5 text-white">
            <b className="jl-font-head">{video.title}</b>
            <a
              href={driveUrl(video.id, "view")}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[14px] text-[#fbe282] underline"
            >
              Video not playing? Open it here
            </a>
          </div>
        </div>
      </div>
    </dialog>
  );
}
