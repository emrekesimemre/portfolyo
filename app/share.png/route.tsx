import { readFile } from "node:fs/promises";
import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const dynamic = "force-static";

export async function GET() {
  const layers = await readFile("public/layers.svg", "base64");
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        alignItems: "center",
        width: "100%",
        height: "100%",
        background: "linear-gradient(120deg, #ffffff, #eaf2ff)",
        color: "#17191e",
        paddingLeft: 78,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", width: 592 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 27,
            color: "#285db8",
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              background: "#3478ed",
              borderRadius: 6,
              marginRight: 16,
            }}
          />
          {profile.focus}
        </div>
        <div
          style={{
            fontSize: 104,
            letterSpacing: -6,
            fontWeight: 700,
            marginTop: 26,
          }}
        >
          {profile.name}
        </div>
        <div
          style={{
            fontSize: 40,
            letterSpacing: -1,
            color: "#4c5769",
            marginTop: 8,
          }}
        >
          {profile.role}
        </div>
      </div>
      {/* ImageResponse renders this image at build time. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`data:image/svg+xml;base64,${layers}`}
        width={527}
        height={425}
        alt=""
      />
    </div>,
    { width: 1200, height: 630 },
  );
}
