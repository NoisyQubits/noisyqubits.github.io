import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "NoisyQubits - from noisy ideas to useful software";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const SERIF_600 =
  "https://cdn.jsdelivr.net/npm/@fontsource/source-serif-4@5/files/source-serif-4-latin-600-normal.woff";
const SERIF_400 =
  "https://cdn.jsdelivr.net/npm/@fontsource/source-serif-4@5/files/source-serif-4-latin-400-normal.woff";
const SANS_500 =
  "https://cdn.jsdelivr.net/npm/@fontsource/figtree@5/files/figtree-latin-500-normal.woff";

export default async function Image() {
  const [serif600, serif400, sans] = await Promise.all([
    fetch(SERIF_600).then((r) => r.arrayBuffer()),
    fetch(SERIF_400).then((r) => r.arrayBuffer()),
    fetch(SANS_500).then((r) => r.arrayBuffer()),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "90px",
        background:
          "radial-gradient(60% 60% at 50% 0%, #15183a 0%, #0c0c0c 60%)",
        color: "#ededea",
        fontFamily: "Serif",
      }}
    >
      <div
        style={{
          fontSize: 22,
          letterSpacing: 6,
          textTransform: "uppercase",
          color: "#8f8b82",
          fontFamily: "Sans",
        }}
      >
        Student-led open-source collective
      </div>
      <div style={{ display: "flex", fontSize: 138, marginTop: 18 }}>
        Noisy<span style={{ color: "#6f8aff" }}>Qubits</span>
      </div>
      <div
        style={{
          fontSize: 46,
          color: "#c9c6bf",
          marginTop: 10,
          fontFamily: "SerifLight",
        }}
      >
        From noisy ideas to useful software.
      </div>
      <div
        style={{
          display: "flex",
          marginTop: 44,
          height: 4,
          width: 260,
          background: "#4666ff",
          borderRadius: 2,
        }}
      />
    </div>,
    {
      ...size,
      fonts: [
        { name: "Serif", data: serif600, weight: 600, style: "normal" },
        { name: "SerifLight", data: serif400, weight: 400, style: "normal" },
        { name: "Sans", data: sans, weight: 500, style: "normal" },
      ],
    },
  );
}
