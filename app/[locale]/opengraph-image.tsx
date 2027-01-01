
import { ImageResponse } from "next/og";

export const alt = "Elias Moraes — Software Engineer";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#020617",
          color: "#f8fafc",
        }}
      >
        <div
          style={{
            width: 64,
            height: 6,
            backgroundColor: "#2dd4bf",
            marginBottom: 32,
          }}
        />

        <div
          style={{
            fontSize: 76,
            fontWeight: 700,
          }}
        >
          Elias Moraes
        </div>

        <div
          style={{
            fontSize: 40,
            color: "#2dd4bf",
            marginTop: 16,
          }}
        >
          Software Engineer
        </div>

        <div
          style={{
            fontSize: 28,
            color: "#94a3b8",
            marginTop: 24,
          }}
        >
          Backend Engineering · APIs · Applied AI
        </div>

        <div
          style={{
            fontSize: 22,
            color: "#94a3b8",
            marginTop: 48,
          }}
        >
          eliasmoraes.vercel.app
        </div>
      </div>
    ),
    { ...size }
  );
}
