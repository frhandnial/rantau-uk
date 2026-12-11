import type { FormKind } from "@/components/forms";
import { memberInfo, site } from "./content";

/** Somewhere a search result or chat button can take you. */
export type Target = { id: string; day?: number } | { form: FormKind };
export type Entry = { title: string; text: string; section: string; keywords?: string; target: Target };

const f = site.flagship_event;
const a = site.about;
const c = site.contact;

const involvementForm: Record<string, FormKind> = {
  "Become a member": "member",
  Volunteer: "volunteer",
  "Affiliate your association": "affiliate",
  "Partner with us": "partner",
};

/** Everything on the page that can be found, all taken from content.json. */
export const ENTRIES: Entry[] = [
  { title: "What is Rantau UK?", text: a.summary, section: "About", keywords: "about who organisation malaysian diaspora network founded", target: { id: "about" } },
  { title: "Meaning of merantau", text: a.name_meaning, section: "About", keywords: "rantau anak name definition", target: { id: "about" } },
  ...a.chapters.map((name) => ({ title: name, text: "One of the seven regional chapters.", section: "Chapters", keywords: "chapter region map near", target: { id: "chapters" } })),
  ...site.history.milestones.map((m) => ({ title: `${m.year}: ${m.title}`, text: m.body, section: "History", keywords: "history story", target: { id: `year-${m.year}` } })),
  { title: "Our vision", text: site.vision_mission.vision, section: "Vision & mission", keywords: "goal aim", target: { id: "vision" } },
  { title: "Our mission", text: site.vision_mission.mission, section: "Vision & mission", keywords: "goal aim", target: { id: "vision" } },
  ...site.vision_mission.commitments.map((v) => ({ title: v.title, text: v.body, section: "Commitments", target: { id: "commitments" } })),
  ...site.vision_mission.values.map((v) => ({ title: v.name, text: v.meaning, section: "Values", keywords: "value", target: { id: "commitments" } })),
  { title: "Meet the committee", text: site.committee.intro, section: "Committee", keywords: "team people leaders", target: { id: "committee" } },
  ...site.committee.members.map((m) => ({
    title: m.name,
    text: `${m.role}. ${m.bio}`,
    section: "Committee",
    keywords: `${m.hometown} ${m.uk_base} committee`,
    target: { id: `member-${memberInfo(m).slug}` },
  })),
  { title: f.name, text: `${f.dates.display}, ${f.hours}, ${f.venue}.`, section: "Festival", keywords: "event date time when where venue hours location", target: { id: "festival" } },
  ...f.highlights.map((h) => ({ title: h.title, text: h.body, section: "Festival", keywords: /makan/i.test(h.title) ? "food eat restaurant" : /stage/i.test(h.title) ? "music dance concert" : /kids/i.test(h.title) ? "children family" : "", target: { id: "whats-on" } })),
  ...f.programme.flatMap((day, i) =>
    day.items.map((item) => ({ title: item.title, text: `${day.day}, ${item.time}`, section: "Programme", keywords: "programme schedule timetable", target: { id: "programme", day: i } })),
  ),
  ...f.tickets.map((t) => ({ title: t.type, text: t.price, section: "Tickets", keywords: "ticket price cost buy book pass", target: { id: "tickets" } })),
  { title: "Festival site map", text: `Find your way around ${f.venue}.`, section: "Festival", keywords: "map toilets entrance gate directions", target: { id: "site-map" } },
  { title: "Apply for a stall", text: "Bring a taste of your state to Jalan Makan or the Pasar Malam.", section: "Get involved", keywords: "sell vendor trader food booth", target: { id: "stalls" } },
  { title: "Voices of anak rantau", text: "Members share what Rantau UK means to them.", section: "Community", keywords: "testimonial review story", target: { id: "voices" } },
  ...site.optional_extras.get_involved.map((g) => ({ title: g.title, text: g.body, section: "Get involved", keywords: "join sign up help sponsor", target: { form: involvementForm[g.title] ?? ("member" as FormKind) } })),
  { title: "Email us", text: `${c.email} or ${c.festival_email}`, section: "Contact", keywords: "contact message", target: { id: "contact" } },
  { title: "Welfare helpline", text: c.helpline, section: "Contact", keywords: "phone call number support crisis emergency contact", target: { id: "contact" } },
  { title: "Address", text: c.address, section: "Contact", keywords: "office location contact", target: { id: "contact" } },
  { title: "Social media", text: "Instagram, TikTok, Facebook and LinkedIn", section: "Contact", keywords: "follow contact", target: { id: "contact" } },
];

/** What people see before they type. */
export const POPULAR = ["Standard day pass", f.name, "Jalan Makan", "Meet the committee", "Become a member", "Welfare helpline"]
  .map((title) => ENTRIES.find((e) => e.title === title))
  .filter((e): e is Entry => e !== undefined);

const STOP = new Set(
  "a an and are at be by can do does for from how i in is it its me my of on or please tell that the there this to us was we what with you your ada adakah apa apakah boleh dan di itu ini ke nak saya yang untuk tentang kah lah".split(" "),
);

/** Malay words and everyday words, with what the page calls them. */
const SAME: Record<string, string> = {
  tiket: "ticket", harga: "price", bila: "when", mana: "where", peta: "map", makanan: "food", sejarah: "history", sukarelawan: "volunteer",
  jawatankuasa: "committee", hubungi: "contact", gerai: "stall", ahli: "member", sertai: "join", kanak: "kids", budak: "kids", muzik: "music",
  telefon: "phone", emel: "email", alamat: "address", jadual: "programme", visi: "vision", misi: "mission", nilai: "values", pelajar: "student",
  presiden: "president", bendahari: "treasurer", setiausaha: "secretary", cawangan: "chapter", bantuan: "support", penaja: "sponsor",
  schedule: "programme", program: "programme", timetable: "programme", branch: "chapter", branches: "chapter", cheap: "early", team: "committee",
  child: "kids", children: "kids", hungry: "food", donate: "partner", vendor: "stall", booth: "stall",
};

export const words = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .split(/[^a-z0-9£]+/)
    .filter(Boolean);

/** Letters you would have to change, add, drop or swap to turn a into b. */
function distance(x: string, y: string): number {
  const d = Array.from({ length: x.length + 1 }, (_, i) => [i, ...Array<number>(y.length).fill(0)]);
  for (let j = 1; j <= y.length; j++) d[0][j] = j;
  for (let i = 1; i <= x.length; i++) {
    for (let j = 1; j <= y.length; j++) {
      const same = x[i - 1] === y[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + same);
      if (i > 1 && j > 1 && x[i - 1] === y[j - 2] && x[i - 2] === y[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[x.length][y.length];
}

/** 4 = same word, 3 = starts with it (as you type, plurals), 1 = a likely typo, 0 = no match. */
export function wordScore(typed: string, word: string): number {
  if (typed === word) return 4;
  if (typed.length >= 2 && word.startsWith(typed)) return 3;
  if (word.length >= 4 && typed.startsWith(word) && typed.length - word.length <= 2) return 3;
  const slips = typed.length >= 8 ? 2 : typed.length >= 5 ? 1 : 0;
  return slips && word.length >= 4 && Math.abs(typed.length - word.length) <= slips && distance(typed, word) <= slips ? 1 : 0;
}

const best = (typed: string, list: string[]) => list.reduce((top, w) => Math.max(top, wordScore(typed, w)), 0);

const INDEX = ENTRIES.map((entry) => ({
  entry,
  title: words(entry.title),
  extra: words(`${entry.keywords ?? ""} ${entry.section}`),
  text: words(entry.text),
}));

export function search(query: string, limit = 8): Entry[] {
  const all = words(query);
  const useful = all.filter((w) => !STOP.has(w));
  const typed = useful.length ? useful : all;
  if (!typed.length) return [];

  const queries = typed.map((w) => {
    const options = SAME[w] ? [w, SAME[w]] : [w];
    // guess at typos only when nothing on the page contains the word as typed
    const known = INDEX.some((item) => options.some((o) => best(o, [...item.title, ...item.extra, ...item.text]) > 1));
    return { options, known };
  });
  const scored = INDEX.map((item, order) => {
    let score = 0;
    let hits = 0;
    for (const { options, known } of queries) {
      const rate = (o: string, list: string[]) => {
        const points = best(o, list);
        return known && points === 1 ? 0 : points;
      };
      const points = Math.max(...options.map((o) => Math.max(rate(o, item.title) * 3, rate(o, item.extra) * 2, rate(o, item.text))));
      if (points) hits++;
      score += points;
    }
    return { entry: item.entry, score, hits, order };
  }).filter((r) => r.hits > 0);

  // prefer results that match every word; only fall back to partial matches when there are none
  const most = scored.reduce((top, r) => Math.max(top, r.hits), 0);
  return scored
    .filter((r) => r.hits === most)
    .sort((x, y) => y.score - x.score || x.order - y.order)
    .slice(0, limit)
    .map((r) => r.entry);
}
