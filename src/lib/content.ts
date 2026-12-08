import raw from "@/content/content.json";
import imageManifest from "@/content/images.json";

/** Everything on the page comes from the hackathon brief (content.json). */
export const site = raw;

export type Member = (typeof raw.committee.members)[number];
export type Milestone = (typeof raw.history.milestones)[number];
export type Ticket = (typeof raw.flagship_event.tickets)[number];
export type ProgrammeDay = (typeof raw.flagship_event.programme)[number];

const images = imageManifest as Record<string, string>;

/** Path of a picture in public/images, or null when it has not been added yet. */
export function imageSrc(name: string): string | null {
  return images[name.toLowerCase()] ?? null;
}

type MemberMeta = { slug: string; short: string; initials: string };

const memberMeta: Record<string, MemberMeta> = {
  "Haris Iskandar": { slug: "haris", short: "Haris", initials: "HI" },
  "Tan Mei Ling": { slug: "mei-ling", short: "Mei Ling", initials: "ML" },
  "Kavitha Ramasamy": { slug: "kavitha", short: "Kavitha", initials: "KR" },
  "Adam Zulkifli": { slug: "adam", short: "Adam", initials: "AZ" },
  "Siti Hajar Kamal": { slug: "siti-hajar", short: "Siti Hajar", initials: "SH" },
  "Daniel Wong Jun Hao": { slug: "daniel", short: "Daniel", initials: "DW" },
  "Arvin Raj Selvam": { slug: "arvin", short: "Arvin", initials: "AR" },
  "Jessica Anak Linggi": { slug: "jessica", short: "Jessica", initials: "JL" },
};

export function memberInfo(member: Member): MemberMeta {
  const known = memberMeta[member.name];
  if (known) return known;
  const words = member.name.split(/\s+/);
  return {
    slug: words.join("-").toLowerCase(),
    short: words[0],
    initials: (words[0][0] + (words[1]?.[0] ?? "")).toUpperCase(),
  };
}

/** "£12" -> 12, "Free" -> 0 */
export function priceValue(price: string): number {
  if (/free/i.test(price)) return 0;
  const n = Number(price.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

/** Turns an image prompt from the brief into readable alt text. */
export function promptToAlt(prompt: string): string {
  const text = prompt.trim();
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** All festival times are UK time. June 2027 is British Summer Time (UTC+1). */
export const FESTIVAL_START = "2027-06-12T11:00:00+01:00";
export const FESTIVAL_END = "2027-06-13T21:00:00+01:00";
export const EARLY_BIRD_END = "2027-03-31T23:59:59+01:00";
