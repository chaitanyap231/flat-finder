"use client";

import { useState } from "react";
import type { Listing } from "@/lib/listings";
import FlatCard from "./FlatCard";

export default function SearchList({ listings }: { listings: Listing[] }) {
  const [query, setQuery] = useState("");

  const normalized = query.trim().toLowerCase();
  const visible = normalized
    ? listings.filter((item) => item.area.toLowerCase().includes(normalized))
    : listings;

  return (
    <div>
      {/* 2a: Controlled search input */}
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by area..."
      />

      {/* 2b & 2c: Filtered grid or empty fallback */}
      {visible.length === 0 ? (
        <p className="empty">No flats found</p>
      ) : (
        <div className="grid">
          {visible.map((flat) => (
            <FlatCard key={flat.id} listing={flat} />
          ))}
        </div>
      )}
    </div>
  );
}