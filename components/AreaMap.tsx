"use client";

import dynamic from "next/dynamic";
import AreaMapComponent from "./AreaMap"; // if AreaMap is imported or defined in another module

const AreaMap = dynamic(() => import("./AreaMap"), {
  ssr: false,
  loading: () => <p>Loading map...</p>,
});
