import { CRYPTOGRAPHY } from "./cryptography";
import { CRYPTOGRAPHY_THEORY } from "./cryptography-theory";
import { DELIVERY } from "./delivery";
import { IDENTITY } from "./identity";
import { OBSERVABILITY } from "./observability";
import { SERVICES } from "./services";
import type { Guide } from "./types";

/** Puts the read-first topics at the front, so every list and the next links follow the same order. */
function inReadingOrder(guide: Guide): Guide {
  const first = guide.readFirst.map((id) => {
    const entry = guide.entries.find((e) => e.id === id);
    if (!entry) throw new Error(`Unknown readFirst topic "${id}" in ${guide.slug}`);
    return entry;
  });
  return { ...guide, entries: [...first, ...guide.entries.filter((e) => !first.includes(e))] };
}

// Public content: general engineering notes only. Never add employer systems, hosts, or partner names.
export const GUIDES: Guide[] = [IDENTITY, CRYPTOGRAPHY, CRYPTOGRAPHY_THEORY, SERVICES, DELIVERY, OBSERVABILITY].map(
  inReadingOrder
);
