"use client";

import { useEffect, useRef, useState } from "react";
import { formatTime, parseTime } from "@/lib/audio";
import { announcePlayStarted, onPlayStarted } from "@/lib/playback";
import type { AudioTrack } from "@/lib/types";

/** Onda de un audio con la zona de recorte resaltada. Tocar busca en ese
    punto. Dos tiradores (inicio y fin) se arrastran con el dedo o el ratón
    (pointer events) para ajustar el recorte, mostrando el tiempo en la barra
    mientras se arrastra. */
function Waveform({
  track,
  onSeek,
  onTrim,
}: {
  track: AudioTrack;
  onSeek: (seconds: number) => void;
  onTrim: (start: number, end: number) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<"start" | "end" | null>(null);
  const [dragging, setDragging] = useState<{
    which: "start" | "end";
    time: number;
  } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#e7e8e9";
    ctx.fillRect(0, 0, w, h);
    const startX = (track.start / track.duration) * w;
    const endX = (track.end / track.duration) * w;
    ctx.fillStyle = "#b8eff5";
    ctx.fillRect(startX, 0, Math.max(1, endX - startX), h);
    ctx.fillStyle = "#0891b2";
    const mid = h / 2;
    const peaks = track.peaks;
    const barW = w / peaks.length;
    for (let i = 0; i < peaks.length; i++) {
      const bh = Math.max(2, peaks[i] * (h - 6));
      ctx.fillRect(i * barW + 0.5, mid - bh / 2, Math.max(1, barW - 1), bh);
    }
  }, [track]);

  function timeFromClientX(clientX: number): number {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return 0;
    const frac = (clientX - rect.left) / rect.width;
    return Math.max(0, Math.min(track.duration, frac * track.duration));
  }

  function applyDrag(clientX: number) {
    const which = dragRef.current;
    if (!which) return;
    const t = timeFromClientX(clientX);
    const GAP = 0.5;
    if (which === "start") {
      const s = Math.min(t, track.end - GAP);
      onTrim(Math.max(0, s), track.end);
      setDragging({ which, time: Math.max(0, s) });
    } else {
      const e = Math.max(t, track.start + GAP);
      onTrim(track.start, Math.min(track.duration, e));
      setDragging({ which, time: Math.min(track.duration, e) });
    }
  }

  function handleKey(which: "start" | "end") {
    return (e: React.KeyboardEvent) => {
      const step = e.shiftKey ? 5 : 1;
      if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
        e.preventDefault();
        if (which === "start")
          onTrim(Math.max(0, track.start - step), track.end);
        else onTrim(track.start, Math.max(track.start + 0.5, track.end - step));
      } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        e.preventDefault();
        if (which === "start")
          onTrim(Math.min(track.end - 0.5, track.start + step), track.end);
        else onTrim(track.start, Math.min(track.duration, track.end + step));
      }
    };
  }

  const startPct = (track.start / track.duration) * 100;
  const endPct = (track.end / track.duration) * 100;

  return (
    <div
      ref={containerRef}
      className="relative h-14 w-full"
      onClick={(e) => {
        // El clic en la onda busca en ese punto; los tiradores detienen
        // la propagación, así que un clic suyo nunca llega aquí.
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;
        const frac = (e.clientX - rect.left) / rect.width;
        onSeek(Math.max(0, Math.min(track.duration, frac * track.duration)));
      }}
    >
      <canvas
        ref={canvasRef}
        width={320}
        height={56}
        className="h-14 w-full cursor-pointer rounded-lg"
        aria-label={`Onda de ${track.name}`}
      />
      {(["start", "end"] as const).map((which) => {
        const pct = which === "start" ? startPct : endPct;
        const time = which === "start" ? track.start : track.end;
        const isDragging = dragging?.which === which;
        return (
          <div
            key={which}
            role="slider"
            tabIndex={0}
            aria-label={
              which === "start" ? "Inicio del recorte" : "Fin del recorte"
            }
            aria-valuemin={0}
            aria-valuemax={track.duration}
            aria-valuenow={Math.round(time)}
            aria-valuetext={formatTime(time)}
            className="absolute top-0 z-10 flex h-full w-4 -translate-x-1/2 cursor-ew-resize touch-none items-stretch justify-center outline-none focus-visible:ring-2 focus-visible:ring-cyan-600"
            style={{ left: `${pct}%` }}
            onPointerDown={(e) => {
              e.stopPropagation();
              e.preventDefault();
              dragRef.current = which;
              (e.target as HTMLElement).setPointerCapture(e.pointerId);
              setDragging({ which, time });
            }}
            onPointerMove={(e) => {
              if (dragRef.current === which) applyDrag(e.clientX);
            }}
            onPointerUp={(e) => {
              if (dragRef.current === which) {
                applyDrag(e.clientX);
                dragRef.current = null;
                setDragging(null);
              }
            }}
            onPointerCancel={() => {
              dragRef.current = null;
              setDragging(null);
            }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKey(which)}
          >
            <span
              className={`block h-full w-1.5 rounded-full ${
                isDragging ? "bg-cyan-700" : "bg-cyan-600"
              } shadow`}
            />
            {isDragging && (
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-[11px] font-bold text-white shadow">
                {which === "start" ? "Inicio " : "Fin "}
                {formatTime(dragging.time)}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

/** Una fila de audio: onda, reproducir, recorte, renombre y eliminar. */
function TrackRow({
  track,
  selected,
  joinChecked,
  onToggleJoin,
  onSelect,
  onDelete,
  onRename,
  onTrim,
  onNotice,
}: {
  track: AudioTrack;
  selected: boolean;
  joinChecked: boolean;
  onToggleJoin: () => void;
  onSelect: () => void;
  onDelete: () => void;
  onRename: (name: string) => void;
  onTrim: (start: number, end: number) => void;
  onNotice: (msg: string) => void;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [startText, setStartText] = useState(formatTime(track.start));
  const [endText, setEndText] = useState(formatTime(track.end));
  const [nameText, setNameText] = useState(track.name);
  /** Límites de recorte actuales: el listener timeupdate los lee de aquí,
      no del `track` que se cerró al crear el elemento de audio, para que
      mover los tiradores después de reproducir sí cambie dónde se para. */
  const trimRef = useRef({ start: track.start, end: track.end });
  trimRef.current = { start: track.start, end: track.end };

  useEffect(() => {
    setStartText(formatTime(track.start));
    setEndText(formatTime(track.end));
  }, [track.start, track.end]);

  useEffect(() => {
    setNameText(track.name);
  }, [track.name]);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, []);

  // Si otro audio empieza a sonar (otra tarjeta o el estudio), este se pausa.
  useEffect(() => {
    return onPlayStarted((id) => {
      if (id !== track.id) {
        audioRef.current?.pause();
        setPlaying(false);
      }
    });
  }, [track.id]);

  function getAudio(): HTMLAudioElement {
    if (!audioRef.current) {
      const audio = new Audio(track.url);
      audio.preservesPitch = true;
      // El estado `playing` sigue a los eventos reales del elemento, no a
      // lo que se asume al pulsar el botón: así el ▶ nunca se queda
      // desincronizado si la reproducción falla o se para sola.
      audio.addEventListener("play", () => {
        setPlaying(true);
        announcePlayStarted(track.id);
      });
      audio.addEventListener("pause", () => setPlaying(false));
      audio.addEventListener("ended", () => setPlaying(false));
      audio.addEventListener("timeupdate", () => {
        const { start, end } = trimRef.current;
        if (audio.currentTime >= end) {
          audio.pause();
          audio.currentTime = start;
        }
      });
      audioRef.current = audio;
    }
    return audioRef.current;
  }

  function togglePlay() {
    const audio = getAudio();
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.playbackRate = track.speed;
      audio.volume = track.volume;
      if (audio.currentTime < track.start || audio.currentTime >= track.end)
        audio.currentTime = track.start;
      const p = audio.play();
      if (p) {
        p.catch(() => {
          setPlaying(false);
          onNotice(
            "No se pudo reproducir el audio en este navegador. Prueba a recargar la página.",
          );
        });
      }
      setPlaying(true);
    }
  }

  function seek(seconds: number) {
    const audio = getAudio();
    audio.currentTime = Math.max(track.start, Math.min(track.end, seconds));
    if (!playing) {
      void audio.play();
      setPlaying(true);
    }
  }

  function commitTrim() {
    const s = parseTime(startText);
    const e = parseTime(endText);
    if (s === null || e === null || e <= s || s >= track.duration) {
      setStartText(formatTime(track.start));
      setEndText(formatTime(track.end));
      return;
    }
    onTrim(s, Math.min(e, track.duration));
  }

  return (
    <article
      className={`rounded-[20px] p-4 ${
        selected ? "bg-[#e9fbfd] ring-2 ring-na-cyan" : "bg-white"
      }`}
    >
      <div className="flex items-start gap-2">
        <label
          className="flex h-9 shrink-0 cursor-pointer items-center"
          title="Marcar para unir con otros audios"
        >
          <input
            type="checkbox"
            checked={joinChecked}
            onChange={onToggleJoin}
            aria-label={`Marcar ${track.name} para unir`}
            className="h-4 w-4 accent-cyan-600"
          />
        </label>
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? "Pausar" : "Reproducir"}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#111] text-base text-white"
        >
          {playing ? "❚❚" : "▶"}
        </button>
        <div className="min-w-0 flex-1">
          {/* Nombre en dos líneas (v1.5.1): antes era un <input> con
              truncate y "muestra-corta.mp3" se veía como "muestra-cor…".
              El textarea envuelve el nombre completo; Enter confirma. */}
          <textarea
            value={nameText}
            onChange={(e) => setNameText(e.target.value)}
            onBlur={() => {
              const v = nameText.trim();
              if (v && v !== track.name) onRename(v);
              else setNameText(track.name);
            }}
            onClick={onSelect}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                (e.target as HTMLTextAreaElement).blur();
              }
            }}
            aria-label="Nombre del audio"
            title={track.name}
            rows={2}
            className="w-full resize-none overflow-hidden rounded-md border border-transparent bg-transparent px-1 py-0.5 text-sm font-bold leading-snug text-na-ink hover:border-na-line focus:border-[#0891b2] focus:outline-none"
          />
          <p className="px-1 font-mono text-[11px] uppercase tracking-[0.14em] text-na-muted">
            {formatTime(track.duration)} · {formatTime(track.end - track.start)}{" "}
            seleccionados
          </p>
        </div>
        <button
          type="button"
          onClick={onDelete}
          aria-label={`Eliminar ${track.name}`}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-lg text-na-faint hover:bg-red-50 hover:text-red-600"
        >
          ×
        </button>
      </div>

      <div
        className="mt-2 block w-full cursor-pointer"
        onClick={onSelect}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter") onSelect();
        }}
      >
        <Waveform track={track} onSeek={seek} onTrim={onTrim} />
      </div>

      <div className="mt-2 flex items-center gap-2 text-xs">
        <label className="flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-na-muted">
          Inicio
          <input
            value={startText}
            onChange={(e) => setStartText(e.target.value)}
            onBlur={commitTrim}
            onKeyDown={(e) => {
              if (e.key === "Enter") (e.target as HTMLInputElement).blur();
            }}
            aria-label="Inicio del recorte"
            className="w-16 rounded-full border border-na-line bg-white px-2 py-1 text-center font-mono text-na-ink"
          />
        </label>
        <label className="flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-na-muted">
          Fin
          <input
            value={endText}
            onChange={(e) => setEndText(e.target.value)}
            onBlur={commitTrim}
            onKeyDown={(e) => {
              if (e.key === "Enter") (e.target as HTMLInputElement).blur();
            }}
            aria-label="Fin del recorte"
            className="w-16 rounded-full border border-na-line bg-white px-2 py-1 text-center font-mono text-na-ink"
          />
        </label>
        <span className="ml-auto font-mono text-[11px] text-na-faint">
          {track.speed !== 1 ? `${track.speed}x` : ""}
        </span>
      </div>
    </article>
  );
}

export default function TrackList({
  tracks,
  selectedId,
  joinIds,
  onToggleJoin,
  onSelect,
  onDelete,
  onRename,
  onTrim,
  onNotice,
}: {
  tracks: AudioTrack[];
  selectedId: string | null;
  joinIds: string[];
  onToggleJoin: (id: string) => void;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
  onRename: (id: string, name: string) => void;
  onTrim: (id: string, start: number, end: number) => void;
  onNotice: (msg: string) => void;
}) {
  // Estado vacío (v1.5.1): antes la caja blanca apenas se distinguía de
  // la tarjeta casi blanca. Ahora fondo gris un poco más marcado con
  // borde, para que se distinga del resto de la tarjeta.
  if (tracks.length === 0) {
    return (
      <p className="rounded-[20px] border border-na-line bg-[#e9eaeb] px-4 py-6 text-center text-sm text-na-muted">
        Todavía no hay audios. Sube uno o graba tu voz para empezar.
      </p>
    );
  }
  return (
    <div className="flex flex-col gap-4">
      {tracks.map((track) => (
        <TrackRow
          key={track.id}
          track={track}
          selected={track.id === selectedId}
          joinChecked={joinIds.includes(track.id)}
          onToggleJoin={() => onToggleJoin(track.id)}
          onSelect={() => onSelect(track.id)}
          onDelete={() => onDelete(track.id)}
          onRename={(name) => onRename(track.id, name)}
          onTrim={(s, e) => onTrim(track.id, s, e)}
          onNotice={onNotice}
        />
      ))}
    </div>
  );
}
