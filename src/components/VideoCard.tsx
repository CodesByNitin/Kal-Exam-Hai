"use client";

import React, { useState } from "react";
import { Clock, ExternalLink, Play, Youtube } from "lucide-react";
import type { VideoResource } from "@/types/study";

export default function VideoCard({ video }: { video: VideoResource }) {
  const [playing, setPlaying] = useState(false);
  const hasEmbed = Boolean(video.youtubeId && video.youtubeId.trim().length > 5);
  const unitLabel = video.units.includes("all")
    ? "Full Subject"
    : video.units.map((u) => `Unit ${u}`).join(", ");

  return (
    <article className="ink-card overflow-hidden">
      <div className="relative aspect-video w-full border-b-2 border-ink-border bg-light-surface-container-low dark:border-dark-outline dark:bg-dark-surface-container-low">
        {hasEmbed && playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full"
          />
        ) : hasEmbed ? (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group flex h-full w-full flex-col items-center justify-center p-6 text-center"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-ink-border bg-light-primary text-light-on-primary shadow-ink-sm transition-transform group-hover:scale-105 dark:border-dark-outline dark:bg-dark-primary dark:text-dark-on-primary">
              <Play className="ml-0.5 h-6 w-6 fill-current" />
            </div>
            <span className="mt-3 font-mono text-xs font-medium text-light-on-surface dark:text-dark-on-surface">
              Click to play one-shot
            </span>
          </button>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded border-2 border-ink-border bg-light-surface-variant text-light-primary dark:border-dark-outline dark:bg-dark-surface-variant dark:text-dark-primary">
              <Youtube className="h-6 w-6" />
            </div>
            <p className="mt-3 text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
              YouTube Embed Slot Ready
            </p>
            <p className="mt-1 max-w-xs text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Paste a verified ID in <code>videos.json</code> or search directly below.
            </p>
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="mb-2 flex flex-wrap items-center gap-1.5 font-mono text-[10px] font-medium">
          <span className="rounded-sm bg-light-tertiary-container px-1.5 py-0.5 text-light-on-tertiary-container">
            {unitLabel}
          </span>
          <span className="inline-flex items-center gap-1 rounded-sm bg-light-surface-container px-1.5 py-0.5 text-light-on-surface dark:bg-dark-surface-container dark:text-dark-on-surface">
            <Clock className="h-3 w-3" />
            {video.duration}
          </span>
          <span className="rounded-sm bg-light-surface-container px-1.5 py-0.5 text-light-on-surface-variant dark:bg-dark-surface-container dark:text-dark-on-surface-variant">
            {video.language}
          </span>
        </div>

        <h3 className="font-headline text-sm font-semibold leading-snug text-light-on-surface dark:text-dark-on-surface">
          {video.title}
        </h3>
        <p className="mt-1 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {video.channel}
        </p>

        {video.description && (
          <p className="mt-2 text-xs leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {video.description}
          </p>
        )}

        <div className="mt-3 flex items-center gap-2 border-t border-subtle-border pt-3 dark:border-dark-outline-variant">
          {hasEmbed ? (
            <a
              href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-light-primary hover:underline dark:text-dark-primary"
            >
              Open on YouTube <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : video.searchUrl ? (
            <a
              href={video.searchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ink-btn-secondary px-3 py-1.5 text-xs font-semibold"
            >
              Search on YouTube <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
