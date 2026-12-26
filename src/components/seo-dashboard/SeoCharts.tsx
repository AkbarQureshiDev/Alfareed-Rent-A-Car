"use client";

import { useState } from "react";

export type TrendPoint = {
  label: string;
  primary: number;
  secondary?: number;
};

export type BarPoint = {
  label: string;
  value: number;
  hint?: string;
};

type LineTrendChartProps = {
  title: string;
  subtitle?: string;
  data: TrendPoint[];
  primaryLabel: string;
  secondaryLabel?: string;
  primaryColor?: string;
  secondaryColor?: string;
  emptyText: string;
  onSelectLabel?: (label: string) => void;
};

export function LineTrendChart({
  title,
  subtitle,
  data,
  primaryLabel,
  secondaryLabel,
  primaryColor = "#0073FF",
  secondaryColor = "#EAB308",
  emptyText,
  onSelectLabel,
}: LineTrendChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [showSecondary, setShowSecondary] = useState(true);

  const width = 640;
  const height = 230;
  const padX = 48;
  const padY = 22;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;

  const hasData = data.length > 0;
  const hasSecondary = Boolean(secondaryLabel) && showSecondary;
  const maxPrimary = hasData ? Math.max(...data.map((d) => d.primary), 1) : 1;
  const maxSecondary =
    hasData && secondaryLabel ? Math.max(...data.map((d) => d.secondary ?? 0), 1) : 1;

  const xAt = (idx: number) =>
    data.length <= 1 ? padX + innerW / 2 : padX + (idx / (data.length - 1)) * innerW;

  const yPrimary = (val: number) => padY + innerH - (val / maxPrimary) * innerH;
  const ySecondary = (val: number) => padY + innerH - (val / maxSecondary) * innerH;

  const primaryPath = data
    .map((d, i) => `${i === 0 ? "M" : "L"}${xAt(i).toFixed(1)},${yPrimary(d.primary).toFixed(1)}`)
    .join(" ");

  const areaPath = hasData
    ? `${primaryPath} L${xAt(data.length - 1).toFixed(1)},${(padY + innerH).toFixed(1)} L${xAt(0).toFixed(1)},${(padY + innerH).toFixed(1)} Z`
    : "";

  const secondaryPath =
    hasSecondary && secondaryLabel
      ? data
          .map(
            (d, i) =>
              `${i === 0 ? "M" : "L"}${xAt(i).toFixed(1)},${ySecondary(d.secondary ?? 0).toFixed(1)}`,
          )
          .join(" ")
      : "";

  const activePoint = hoveredIdx !== null ? data[hoveredIdx] : null;
  const gradientId = `area-${title.replace(/[^a-zA-Z0-9]/g, "").slice(0, 12)}`;

  return (
    <div className="rounded-2xl border border-primary/10 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="font-heading text-base font-bold text-primary">{title}</h3>
          {subtitle ? <p className="mt-0.5 text-xs text-muted">{subtitle}</p> : null}
        </div>
        {hasData ? (
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: primaryColor }} />
              {primaryLabel}
            </span>
            {secondaryLabel ? (
              <button
                type="button"
                onClick={() => setShowSecondary((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 transition ${
                  showSecondary ? "bg-amber-50 text-primary" : "bg-gray-100 text-muted line-through opacity-60"
                }`}
                title="Toggle secondary series"
              >
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: secondaryColor }} />
                {secondaryLabel}
              </button>
            ) : null}
          </div>
        ) : null}
      </div>

      {!hasData ? (
        <div className="mt-4 flex h-[200px] items-center justify-center rounded-xl border border-dashed border-primary/15 bg-[#f8fafc] px-4 text-center text-xs text-muted sm:text-sm">
          {emptyText}
        </div>
      ) : (
        <div className="relative mt-4 overflow-x-auto">
          {/* Interactive Hover Summary Strip */}
          <div className="mb-2 flex min-h-[26px] flex-wrap items-center justify-between gap-2 rounded-lg bg-[#f8fafc] px-3 py-1 text-xs">
            {activePoint ? (
              <>
                <span className="font-semibold text-primary">{activePoint.label}</span>
                <span className="flex flex-wrap items-center gap-3">
                  <span className="font-semibold" style={{ color: primaryColor }}>
                    {primaryLabel}: {activePoint.primary.toLocaleString("en-PK")}
                  </span>
                  {hasSecondary && secondaryLabel ? (
                    <span className="font-semibold text-amber-700">
                      {secondaryLabel}: {(activePoint.secondary ?? 0).toLocaleString("en-PK")}
                    </span>
                  ) : null}
                </span>
              </>
            ) : (
              <span className="text-muted">Hover or tap any point to inspect exact values</span>
            )}
          </div>

          <svg
            viewBox={`0 0 ${width} ${height}`}
            role="img"
            aria-label={`${title} chart`}
            className="h-[215px] w-full min-w-[360px]"
            onMouseLeave={() => setHoveredIdx(null)}
          >
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={primaryColor} stopOpacity="0.18" />
                <stop offset="100%" stopColor={primaryColor} stopOpacity="0.01" />
              </linearGradient>
            </defs>

            {[0, 0.25, 0.5, 0.75, 1].map((t) => {
              const y = padY + innerH * (1 - t);
              return (
                <g key={t}>
                  <line
                    x1={padX}
                    y1={y}
                    x2={width - padX}
                    y2={y}
                    stroke="#E2E8F0"
                    strokeWidth="1"
                  />
                  <text
                    x={padX - 6}
                    y={y + 4}
                    textAnchor="end"
                    fontSize="10"
                    fill="#64748B"
                  >
                    {Math.round(maxPrimary * t).toLocaleString("en-PK")}
                  </text>
                  {hasSecondary ? (
                    <text
                      x={width - padX + 6}
                      y={y + 4}
                      textAnchor="start"
                      fontSize="9.5"
                      fill="#B45309"
                    >
                      {Math.round(maxSecondary * t).toLocaleString("en-PK")}
                    </text>
                  ) : null}
                </g>
              );
            })}

            {areaPath ? <path d={areaPath} fill={`url(#${gradientId})`} /> : null}

            {hoveredIdx !== null ? (
              <line
                x1={xAt(hoveredIdx)}
                y1={padY}
                x2={xAt(hoveredIdx)}
                y2={padY + innerH}
                stroke="#94A3B8"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
            ) : null}

            {secondaryPath ? (
              <path
                d={secondaryPath}
                fill="none"
                stroke={secondaryColor}
                strokeWidth="2"
                strokeDasharray="4 3"
              />
            ) : null}

            <path d={primaryPath} fill="none" stroke={primaryColor} strokeWidth="2.5" strokeLinejoin="round" />

            {data.map((d, i) => {
              const active = hoveredIdx === i;
              const bandW = data.length > 1 ? innerW / data.length : innerW;
              return (
                <g
                  key={`${d.label}-${i}`}
                  onMouseEnter={() => setHoveredIdx(i)}
                  onClick={() => onSelectLabel?.(d.label)}
                  className={onSelectLabel ? "cursor-pointer" : undefined}
                >
                  {/* Wide invisible hit target for easy hover */}
                  <rect
                    x={xAt(i) - bandW / 2}
                    y={padY}
                    width={bandW}
                    height={innerH}
                    fill="transparent"
                  />
                  {hasSecondary ? (
                    <circle
                      cx={xAt(i)}
                      cy={ySecondary(d.secondary ?? 0)}
                      r={active ? 5 : 2.5}
                      fill={secondaryColor}
                      stroke="#fff"
                      strokeWidth={active ? 1.5 : 0}
                    />
                  ) : null}
                  <circle
                    cx={xAt(i)}
                    cy={yPrimary(d.primary)}
                    r={active ? 5.5 : 3.5}
                    fill={primaryColor}
                    stroke="#fff"
                    strokeWidth={active ? 2 : 0}
                  >
                    <title>
                      {d.label}: {primaryLabel} {d.primary}
                      {secondaryLabel ? `, ${secondaryLabel} ${d.secondary ?? 0}` : ""}
                    </title>
                  </circle>
                  {data.length <= 10 ||
                  i === 0 ||
                  i === data.length - 1 ||
                  i % Math.ceil(data.length / 6) === 0 ? (
                    <text
                      x={xAt(i)}
                      y={height - 4}
                      textAnchor="middle"
                      fontSize="9.5"
                      fill={active ? "#0F172A" : "#64748B"}
                      fontWeight={active ? "700" : "400"}
                    >
                      {d.label}
                    </text>
                  ) : null}
                </g>
              );
            })}
          </svg>
        </div>
      )}
    </div>
  );
}

type HorizontalBarChartProps = {
  title: string;
  subtitle?: string;
  data: BarPoint[];
  barColor?: string;
  emptyText: string;
  onSelectLabel?: (label: string) => void;
};

export function HorizontalBarChart({
  title,
  subtitle,
  data,
  barColor = "#0073FF",
  emptyText,
  onSelectLabel,
}: HorizontalBarChartProps) {
  const maxVal = data.length > 0 ? Math.max(...data.map((d) => d.value), 1) : 1;

  return (
    <div className="rounded-2xl border border-primary/10 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-heading text-base font-bold text-primary">{title}</h3>
          {subtitle ? <p className="mt-0.5 text-xs text-muted">{subtitle}</p> : null}
        </div>
        {onSelectLabel && data.length > 0 ? (
          <span className="shrink-0 rounded-full bg-secondary/10 px-2.5 py-0.5 text-[10px] font-semibold text-secondary">
            Click bar to filter
          </span>
        ) : null}
      </div>

      {data.length === 0 ? (
        <div className="mt-4 flex h-[180px] items-center justify-center rounded-xl border border-dashed border-primary/15 bg-[#f8fafc] px-4 text-center text-xs text-muted sm:text-sm">
          {emptyText}
        </div>
      ) : (
        <ul className="mt-4 space-y-2.5">
          {data.map((item) => {
            const pct = Math.max(2, Math.round((item.value / maxVal) * 100));
            const content = (
              <>
                <div className="mb-1 flex items-center justify-between gap-2 text-xs">
                  <span
                    className="truncate font-medium text-primary group-hover:text-secondary"
                    title={item.label}
                  >
                    {item.label}
                  </span>
                  <span className="shrink-0 font-semibold text-primary">
                    {item.value.toLocaleString("en-PK")}
                    {item.hint ? (
                      <span className="font-normal text-muted"> · {item.hint}</span>
                    ) : null}
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#eef2f6]">
                  <div
                    className="h-full rounded-full transition-all duration-300 group-hover:brightness-110"
                    style={{ width: `${pct}%`, backgroundColor: barColor }}
                  />
                </div>
              </>
            );

            return (
              <li key={item.label}>
                {onSelectLabel ? (
                  <button
                    type="button"
                    onClick={() => onSelectLabel(item.label)}
                    className="group block w-full rounded-lg p-1.5 text-left transition hover:bg-[#f8fafc]"
                  >
                    {content}
                  </button>
                ) : (
                  <div className="group">{content}</div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
