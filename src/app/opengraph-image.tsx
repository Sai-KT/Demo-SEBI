import { ImageResponse } from "next/og";
import { clientConfig } from "@/config/clientConfig";

export const alt = `${clientConfig.brand.tradeName} — SEBI-Registered Research Analyst (${clientConfig.brand.sebiRegNo})`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

/**
 * Offline-safe static Open Graph card generated with `next/og` `ImageResponse`
 * (zero external network font fetches; reads verified `clientConfig.brand.*` keys).
 */
export default function OpenGraphImage() {
  const { brand, isDemoMode } = clientConfig;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0F2942",
          color: "#FAF9F6",
          padding: "56px 64px",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top brass hairline rule */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 6,
            backgroundColor: "#B58D3D",
            display: "flex",
          }}
        />

        {/* Subtle outer parchment frame */}
        <div
          style={{
            position: "absolute",
            top: 28,
            left: 28,
            right: 28,
            bottom: 28,
            border: "1px solid rgba(250, 249, 246, 0.22)",
            display: "flex",
          }}
        />

        {/* Header Row: Geometric Crest + Optional Demo Template Badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <svg
              width="56"
              height="56"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="2.5"
                y="2.5"
                width="27"
                height="27"
                rx="2.5"
                stroke="#FAF9F6"
                strokeOpacity="0.35"
                strokeWidth="1"
              />
              <circle
                cx="16"
                cy="16"
                r="10"
                stroke="#FAF9F6"
                strokeWidth="1.6"
              />
              <ellipse
                cx="16"
                cy="16"
                rx="4.8"
                ry="10"
                stroke="#FAF9F6"
                strokeWidth="1.25"
              />
              <line
                x1="6"
                y1="16"
                x2="26"
                y2="16"
                stroke="#FAF9F6"
                strokeWidth="1.25"
              />
              <line
                x1="16"
                y1="3"
                x2="16"
                y2="29"
                stroke="#B58D3D"
                strokeWidth="1.5"
              />
              <circle cx="16" cy="16" r="2" fill="#FAF9F6" />
            </svg>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span
                style={{
                  fontSize: 16,
                  letterSpacing: 2.5,
                  textTransform: "uppercase",
                  color: "#CBD5E1",
                }}
              >
                SEBI-Registered Research Analyst
              </span>
              <span
                style={{
                  fontSize: 15,
                  color: "#94A3B8",
                }}
              >
                Independent Institutional Equity Research
              </span>
            </div>
          </div>

          {isDemoMode ? (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                border: "1px solid #B58D3D",
                backgroundColor: "#FEF3C7",
                color: "#78350F",
                padding: "8px 16px",
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: 1.5,
                textTransform: "uppercase",
              }}
            >
              Demo Template
            </div>
          ) : null}
        </div>

        {/* Center Brand Wordmark */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
            maxWidth: 960,
          }}
        >
          <div
            style={{
              width: 72,
              height: 3,
              backgroundColor: "#B58D3D",
              display: "flex",
            }}
          />
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              fontFamily: "serif",
              letterSpacing: -1,
              lineHeight: 1.08,
              color: "#FAF9F6",
            }}
          >
            {brand.tradeName}
          </div>
          <div
            style={{
              fontSize: 24,
              lineHeight: 1.4,
              color: "#CBD5E1",
            }}
          >
            Statutory Disclosures · Investor Charter · Complaints Data · Research Briefs
          </div>
        </div>

        {/* Bottom Regulatory Identifier Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(250, 249, 246, 0.25)",
            paddingTop: 22,
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span
                style={{
                  fontSize: 13,
                  letterSpacing: 1.8,
                  textTransform: "uppercase",
                  color: "#94A3B8",
                }}
              >
                SEBI Reg. No.
              </span>
              <span
                style={{
                  fontSize: 24,
                  fontWeight: 700,
                  fontFamily: "monospace",
                  color: "#FFFFFF",
                }}
              >
                {brand.sebiRegNo}
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span
                style={{
                  fontSize: 13,
                  letterSpacing: 1.8,
                  textTransform: "uppercase",
                  color: "#94A3B8",
                }}
              >
                BSE (RAASB) Enlistment
              </span>
              <span
                style={{
                  fontSize: 24,
                  fontWeight: 700,
                  fontFamily: "monospace",
                  color: "#FFFFFF",
                }}
              >
                {brand.bseEnlistmentNo}
              </span>
            </div>
          </div>

          <span
            style={{
              fontSize: 15,
              color: "#CBD5E1",
            }}
          >
            {brand.registeredName}
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
