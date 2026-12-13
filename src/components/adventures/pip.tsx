export function Pip({
  mood = "curious",
}: {
  mood?: "curious" | "thinking" | "cheer" | "encourage";
}) {
  return (
    <div
      className={`pip pip-${mood}`}
      aria-hidden="true"
      style={{ display: "flex" }}
    >
      <svg width="180" height="190" viewBox="0 0 180 190" fill="none">
        <ellipse
          className="pip-shadow"
          cx="90"
          cy="177"
          rx="43"
          ry="8"
          fill="#080726"
          opacity=".18"
        />
        <g className="pip-body">
          <path
            className="pip-antenna"
            d="M90 38V19"
            stroke="#c9fb7d"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <circle cx="90" cy="14" r="8" fill="#c9fb7d" />
          <path
            className="pip-arm pip-arm-left"
            d="M36 93 20 112 27 126"
            stroke="#b09aff"
            strokeWidth="13"
            strokeLinecap="round"
          />
          <path
            className="pip-arm pip-arm-right"
            d="m144 93 16 19-7 14"
            stroke="#b09aff"
            strokeWidth="13"
            strokeLinecap="round"
          />
          <rect
            x="38"
            y="36"
            width="104"
            height="116"
            rx="30"
            fill="#8f6be9"
            stroke="#302143"
            strokeWidth="4"
          />
          <rect x="48" y="47" width="84" height="71" rx="23" fill="#27243b" />
          <g className="pip-eyes" fill="#d5ff91">
            {mood === "cheer" ? (
              <>
                <path
                  d="m60 78 9-8 9 8m24 0 9-8 9 8"
                  stroke="#d5ff91"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </>
            ) : (
              <>
                <rect
                  x={mood === "thinking" ? 65 : 62}
                  y="68"
                  width="12"
                  height={mood === "encourage" ? 13 : 20}
                  rx="6"
                />
                <rect
                  x={mood === "thinking" ? 105 : 102}
                  y="68"
                  width="12"
                  height={mood === "encourage" ? 13 : 20}
                  rx="6"
                />
              </>
            )}
          </g>
          <path
            d={
              mood === "cheer"
                ? "M77 94q13 18 26 0Z"
                : mood === "thinking"
                  ? "M85 100h10"
                  : "M80 96q10 10 20 0"
            }
            stroke="#d5ff91"
            strokeWidth="4"
            fill={mood === "cheer" ? "#d5ff91" : "none"}
            strokeLinecap="round"
          />
          <rect x="72" y="129" width="36" height="7" rx="3.5" fill="#d5ff91" />
          <path
            d="m63 152-5 12m59-12 5 12"
            stroke="#b09aff"
            strokeWidth="12"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
}
