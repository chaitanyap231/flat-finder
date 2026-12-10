"use client";
import AreaMap from "@/components/AreaMap";

// TODO (Task 4b): AreaMap only works in the browser. Load it so it is never rendered on the server.

export default function MapBox({ area }: { area: string }) {
const AreaMap = dynamic(() => import("./AreaMap"), {
  ssr: false,
  loading: () => <p>Loading map...</p>,
});
}


