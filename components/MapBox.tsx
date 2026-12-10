"use client";
import dynamic from "next/dynamic";

// TODO (Task 4b): AreaMap only works in the browser. Load it so it is never rendered on the server.

const AreaMap = dynamic(() => import("./AreaMap"), {
  ssr: false,
  loading: () => <p>Loading map...</p>,
});

export default function MapBox({ area }: { area: string }) {
  return <AreaMap area={area} />;
}


