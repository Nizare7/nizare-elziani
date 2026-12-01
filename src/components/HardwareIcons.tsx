import React from 'react';

export function TorxScrew({ className = '' }: { className?: string }) {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <circle
        cx="6"
        cy="6"
        r="5"
        className="fill-[#B8BAB4] dark:fill-[#2C2C2A] stroke-[#181818] dark:stroke-[#686862]"
        strokeWidth="1.2"
      />
      <path
        d="M2.6 4.2A4 4 0 0 1 9.4 4.2"
        className="stroke-white/70 dark:stroke-white/20"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <path
        d="M6 3.3L7.2 4.4L8.6 4.7L8.1 6L8.6 7.3L7.2 7.6L6 8.7L4.8 7.6L3.4 7.3L3.9 6L3.4 4.7L4.8 4.4Z"
        className="fill-[#181818] dark:fill-[#0B0B0A]"
      />
    </svg>
  );
}

/* 1. Jack Audio 3.5mm */
export function AudioJackIcon() {
  return (
    <span
      className="hidden sm:inline-flex items-center gap-1 font-mono text-[9px] text-[#6E6E6A] select-none"
      title="3.5mm Audio Out"
      aria-hidden="true"
    >
      <span className="opacity-40">//</span>
      <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
        <circle
          cx="6"
          cy="6"
          r="4.6"
          className="stroke-[#181818] dark:stroke-[#9A9A94]"
          strokeWidth="1.2"
        />
        <circle cx="6" cy="6" r="1.9" className="fill-[#181818] dark:fill-[#F0F0EC]" />
      </svg>
      <span>3.5MM</span>
    </span>
  );
}

/* 2. Connettore UART 4-pin */
export function UartIcon() {
  return (
    <span
      className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#6E6E6A] select-none"
      title="UART / JTAG Debug Interface"
      aria-hidden="true"
    >
      <svg width="16" height="9" viewBox="0 0 16 9" fill="none">
        <rect
          x="0.75"
          y="1"
          width="14.5"
          height="7"
          rx="1"
          className="stroke-[#181818] dark:stroke-[#9A9A94]"
          strokeWidth="1.1"
        />
        <circle cx="3.8" cy="4.5" r="0.9" className="fill-[#181818] dark:fill-[#F0F0EC]" />
        <circle cx="6.6" cy="4.5" r="0.9" className="fill-[#181818] dark:fill-[#F0F0EC]" />
        <circle cx="9.4" cy="4.5" r="0.9" className="fill-[#181818] dark:fill-[#F0F0EC]" />
        <circle cx="12.2" cy="4.5" r="0.9" className="fill-[#FF4F00]" />
      </svg>
      <span>UART</span>
    </span>
  );
}

/* 3. Porta USB-C */
export function UsbCIcon() {
  return (
    <span
      className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#6E6E6A] select-none"
      title="USB-C High-Speed Data & Power"
      aria-hidden="true"
    >
      <svg width="16" height="9" viewBox="0 0 16 9" fill="none">
        <rect
          x="0.75"
          y="0.75"
          width="14.5"
          height="7.5"
          rx="3.75"
          className="stroke-[#181818] dark:stroke-[#9A9A94]"
          strokeWidth="1.2"
        />
        <line
          x1="4"
          y1="4.5"
          x2="12"
          y2="4.5"
          className="stroke-[#FF4F00]"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
      <span>USB-C // 5V-20V</span>
    </span>
  );
}