import { CRYPTOGRAPHY } from "./cryptography";
import { CRYPTOGRAPHY_THEORY } from "./cryptography-theory";
import { DELIVERY } from "./delivery";
import { IDENTITY } from "./identity";
import { OBSERVABILITY } from "./observability";
import { SERVICES } from "./services";
import type { Guide } from "./types";

// Public content: general engineering notes only. Never add employer systems, hosts, or partner names.
export const GUIDES: Guide[] = [IDENTITY, CRYPTOGRAPHY, CRYPTOGRAPHY_THEORY, SERVICES, DELIVERY, OBSERVABILITY];
