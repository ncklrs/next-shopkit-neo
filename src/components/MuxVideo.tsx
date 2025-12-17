"use client";

import MuxPlayer from "@mux/mux-player-react";
import { forwardRef, type CSSProperties } from "react";

export interface MuxVideoAsset {
  _type: "mux.videoAsset";
  playbackId: string;
  assetId?: string;
  status?: string;
  data?: {
    playback_ids?: Array<{
      id: string;
      policy: "public" | "signed";
    }>;
    aspect_ratio?: string;
    duration?: number;
  };
}

export interface MuxVideoProps {
  playbackId: string;
  title?: string;
  poster?: string;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  controls?: boolean;
  playsInline?: boolean;
  className?: string;
  style?: CSSProperties;
  aspectRatio?: string;
  onPlay?: () => void;
  onPause?: () => void;
  onEnded?: () => void;
  onLoadedData?: () => void;
  primaryColor?: string;
  secondaryColor?: string;
  accentColor?: string;
}

export const MuxVideo = forwardRef<any, MuxVideoProps>(
  (
    {
      playbackId,
      title,
      poster,
      autoPlay = false,
      loop = false,
      muted = false,
      controls = true,
      playsInline = true,
      className,
      style,
      aspectRatio,
      onPlay,
      onPause,
      onEnded,
      onLoadedData,
      primaryColor,
      secondaryColor,
      accentColor,
    },
    ref
  ) => {
    if (!playbackId) {
      return null;
    }

    return (
      <MuxPlayer
        ref={ref}
        playbackId={playbackId}
        metadata={title ? { video_title: title } : undefined}
        poster={poster}
        autoPlay={autoPlay ? "muted" : false}
        loop={loop}
        muted={muted || autoPlay}
        playsInline={playsInline}
        className={className}
        style={style as any}
        streamType="on-demand"
        onPlay={onPlay}
        onPause={onPause}
        onEnded={onEnded}
        onLoadedData={onLoadedData}
        primaryColor={primaryColor}
        secondaryColor={secondaryColor}
        accentColor={accentColor}
        {...(controls ? {} : { "data-controls": "none" })}
      />
    );
  }
);

MuxVideo.displayName = "MuxVideo";

export function getMuxThumbnailUrl(
  playbackId: string,
  options?: {
    time?: number;
    width?: number;
    height?: number;
    fit_mode?: "preserve" | "stretch" | "crop" | "smartcrop" | "pad";
  }
): string {
  const params = new URLSearchParams();
  if (options?.time !== undefined) params.set("time", String(options.time));
  if (options?.width) params.set("width", String(options.width));
  if (options?.height) params.set("height", String(options.height));
  if (options?.fit_mode) params.set("fit_mode", options.fit_mode);

  const queryString = params.toString();
  return `https://image.mux.com/${playbackId}/thumbnail.jpg${queryString ? `?${queryString}` : ""}`;
}

export function getMuxStreamUrl(playbackId: string): string {
  return `https://stream.mux.com/${playbackId}.m3u8`;
}

export function extractPlaybackId(
  muxVideo: MuxVideoAsset | { asset?: MuxVideoAsset } | null | undefined
): string | null {
  if (!muxVideo) return null;

  if ("playbackId" in muxVideo && muxVideo.playbackId) {
    return muxVideo.playbackId;
  }

  if ("asset" in muxVideo && muxVideo.asset?.playbackId) {
    return muxVideo.asset.playbackId;
  }

  if (
    "asset" in muxVideo &&
    muxVideo.asset?.data?.playback_ids?.[0]?.id
  ) {
    return muxVideo.asset.data.playback_ids[0].id;
  }

  return null;
}

export default MuxVideo;
