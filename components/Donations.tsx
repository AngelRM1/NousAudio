"use client";

import { useState } from "react";

/** Apoya NousAudio: donaciones voluntarias, sin bloquear funciones. */
export default function Donations() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="na-btn na-btn-secondary"
      >
        Apoya NousAudio
      </button>
      {open && (
        <div className="absolute right-0 top-full z-30 mt-2 w-72 rounded-[24px] bg-white p-5 shadow-[0_12px_40px_rgba(0,0,0,0.10)]">
          <p className="na-eyebrow text-na-ink">Apoya NousAudio</p>
          <p className="mt-1 text-xs text-na-muted">
            Donaciones voluntarias. No bloquean ninguna función.
          </p>
          <div className="mt-3 flex flex-col gap-2 text-sm">
            <a
              href="https://paypal.me/engelarm"
              target="_blank"
              rel="noreferrer"
              className="na-btn na-btn-primary w-full"
            >
              PayPal
            </a>
            <a
              href="https://buymeacoffee.com/engelarm"
              target="_blank"
              rel="noreferrer"
              className="na-btn w-full bg-amber-400 text-[#111]"
            >
              Buy Me a Coffee
            </a>
            <a
              href="https://nouslogic.xyz/dona-un-cafe"
              target="_blank"
              rel="noreferrer"
              className="na-btn na-btn-secondary w-full"
            >
              nouslogic.xyz/dona-un-cafe
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
