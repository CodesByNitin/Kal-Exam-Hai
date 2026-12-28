"use client";

import React, { useState } from "react";
import { Clock, ExternalLink, ListVideo, Play, Youtube } from "lucide-react";
import type { VideoResource } from "@/types/study";

export default function VideoCard({ video }: { video: VideoResource }) {
  const [playing, setPlaying] = useState(false);

  const hasVideo = Boolean(video.youtubeId && video.youtubeId.trim().length > 5);
  const hasPlaylist = Boolean(video.playlistId && video.playlistId.trim().length > 5);
  const hasEmbed = hasVideo || hasPlaylist;

  const embedSrc = hasPlaylist
    ? `https://www.youtube-nocookie.com/embed/videoseries?list=${video.playlistId}&autoplay=1&rel=0`
    : `https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`;

  const externalUrl = hasPlaylist
    ? `https://www.youtube.com/playlist?list=${video.playlistId}`
    : hasVideo
    ? `https://www.youtube.com/watch?v=${video.youtubeId}`
    : video.searchUrl;

  const unitLabel = video.units.includes("all")
    ? "Full Subject"
    : video.units.map((u) => `Unit ${u}`).join(", ");

  return (
    <article className="ink-card flex flex-col justify-between overflow-hidden">
      <div>
        <div className="relative aspect-video w-full border-b-2 border-ink-border bg-dark-surface-container-lowest dark:border-dark-outline">
          {hasEmbed && playing ? (
            <iframe
              src={embedSrc}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="h-full w-full"
            />
          ) : hasEmbed ? (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="group relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-6 text-center"
            >
              {hasVideo && (
                <img
                  src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                  alt={video.title}
                  width={480}
                  height={360}
                  className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-300 group-hover:scale-105 group-hover:opacity-70"
                  loading="lazy"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-dark-surface-container-lowest/80 via-dark-surface-container-lowest/35 to-transparent" />
              <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 border-light-on-tertiary-container bg-light-primary text-light-on-primary shadow-ink-sm transition-transform group-hover:scale-105 dark:bg-dark-primary dark:text-dark-on-primary">
                <Play className="ml-0.5 h-6 w-6 fill-current" />
              </div>
              <span className="relative z-10 mt-3 rounded-sm bg-dark-surface-container-lowest/80 px-2.5 py-1 font-mono text-[11px] font-medium text-light-surface-bright">
                {hasPlaylist ? "Click to play full playlist" : "Click to play one-shot"}
              </span>
            </button>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-light-surface-container-low p-6 text-center dark:bg-dark-surface-container-low">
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
            {hasPlaylist && (
              <span className="inline-flex items-center gap-1 rounded-sm bg-light-surface-variant px-1.5 py-0.5 text-light-primary dark:bg-dark-surface-variant dark:text-dark-primary">
                <ListVideo className="h-3 w-3" />
                Playlist
              </span>
            )}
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
          <p className="mt-1 font-mono text-[11px] font-medium text-light-primary dark:text-dark-primary">
            {video.channel}
          </p>

          {video.description && (
            <p className="mt-2 text-xs leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {video.description}
            </p>
          )}
        </div>
      </div>

      {externalUrl && (
        <div className="flex items-center justify-between gap-2 border-t border-subtle-border px-4 py-3 dark:border-dark-outline-variant">
          {hasEmbed ? (
            <a
              href={externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-light-primary hover:underline dark:text-dark-primary"
            >
              {hasPlaylist ? "Open Playlist on YouTube" : "Open on YouTube"}{" "}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : (
            <a
              href={externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ink-btn-secondary px-3 py-1.5 text-xs font-semibold"
            >
              Search on YouTube <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      )}
    </article>
  );
}
