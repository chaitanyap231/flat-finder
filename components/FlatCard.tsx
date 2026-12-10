import Image from "next/image";
import type { Listing } from "@/lib/listings";

export default function FlatCard({ listing }: { listing: Listing }) {
  return (
    <div className="photo">
      <Image
        src={listing.image}
        alt={listing.title}
        fill
        sizes="(max-width: 600px) 100vw, 33vw"
        style={{ objectFit: "cover" }}
      />
    </div>
  );
}
  