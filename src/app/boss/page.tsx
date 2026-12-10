import type { Metadata } from "next";
import { BossMission } from "@/components/boss/boss-mission";
export const metadata: Metadata = { title: "Final boss — Launch Control" };
export default function Boss() {
  return <BossMission />;
}
