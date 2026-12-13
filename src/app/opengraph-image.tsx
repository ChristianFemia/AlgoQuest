import { ImageResponse } from "next/og";
import { Pip } from "@/components/adventures/pip";
export const alt =
  "AlgoQuest: Join Pip for eight hands-on algorithm missions and a final boss.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        background: "#e9e1f2",
        color: "#352e46",
        padding: 60,
        alignItems: "center",
        gap: 55,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", width: 660 }}>
        <div
          style={{
            display: "flex",
            fontSize: 26,
            fontWeight: 700,
            color: "#79578e",
            marginBottom: 30,
          }}
        >
          algoquest.
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 66,
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: -2,
          }}
        >
          Your next algorithm adventure.
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 25,
            lineHeight: 1.5,
            marginTop: 28,
            color: "#655270",
          }}
        >
          8 missions. One curious robot. A final boss.
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 22,
            marginTop: 30,
            color: "#67477d",
          }}
        >
          Predict. Try. Discover.
        </div>
      </div>
      <div
        style={{
          display: "flex",
          width: 300,
          height: 380,
          background: "#7d6a94",
          borderRadius: 36,
          alignItems: "center",
          justifyContent: "center",
          border: "3px solid #bca6d1",
        }}
      >
        <div style={{ display: "flex", width: 220, height: 250 }}>
          <Pip mood="cheer" />
        </div>
      </div>
    </div>,
    size,
  );
}
