import { memberInfo, site, type Member } from "./content";
import { search, words, wordScore, type Target } from "./search";

/**
 * The chat's built-in answers (English and Malay). They run in the visitor's browser and are put
 * together from content.json, so they cost nothing and can't get a price or a date wrong.
 */
export type ChatButton = { label: string; target: Target };
export type Answer = { text: string; buttons: ChatButton[] };

const f = site.flagship_event;
const a = site.about;
const c = site.contact;
const v = site.vision_mission;
const highlight = (name: string) => f.highlights.find((h) => h.title.includes(name))?.body ?? "";
const list = (items: string[]) => items.map((i) => `- ${i}`).join("\n");
const day = (i: number) => `**${f.programme[i].day}**\n${list(f.programme[i].items.map((x) => `${x.time} ${x.title}`))}`;

const MALAY = new Set(
  "ada adakah apa apakah berapa bila boleh macam mana bagaimana dan di hai harga itu ini kat ke kenapa nak saya siapa tak tiket untuk yang makanan terima kasih tolong awak kamu anda dengan jadual mula sertai jadi ahli sukarelawan gerai hubungi sejarah bukan ya tentang jawatankuasa maksud pelajar kanak bantuan salam waalaikumsalam assalamualaikum".split(" "),
);
export function isMalay(text: string): boolean {
  const all = words(text).filter((w) => !["merantau", "rantau", "uk", "anak"].includes(w));
  const malay = all.filter((w) => MALAY.has(w)).length;
  return malay > 0 && malay >= all.length / 3;
}

type Topic = { keys: string[]; en: () => string; ms: () => string; buttons?: () => ChatButton[] };

const tickets: ChatButton = { label: "See tickets", target: { id: "tickets" } };
const programme = (i = 0): ChatButton => ({ label: "Full programme", target: { id: "programme", day: i } });
const contact: ChatButton = { label: "Contact details", target: { id: "contact" } };

const TOPICS: Topic[] = [
  {
    keys: ["999", "suicide", "danger", "kecemasan", "in crisis", "kill myself", "hurt myself", "emergency"],
    en: () => "If someone is in danger right now, please call **999** (it's free and open all day, every day). To talk to someone at any time, Samaritans are on **116 123**.\n\nPlease note Rantau UK is a made-up organisation for a demo, so the helpline number on this site is not real.",
    ms: () => "Jika ada sesiapa dalam bahaya sekarang, sila hubungi **999** (percuma, 24 jam). Untuk berbual dengan seseorang pada bila-bila masa, Samaritans ada di **116 123**.\n\nRantau UK ialah organisasi rekaan untuk demo, jadi nombor talian bantuan di laman ini tidak benar.",
  },
  {
    keys: ["halal", "vegetarian", "vegan", "allergy", "allergies", "parking", "park", "parkir", "wheelchair", "accessible", "accessibility", "dog", "dogs", "pets", "refund", "refunds", "cancel", "camping", "alcohol", "surau", "prayer", "solat", "weather", "rain", "hujan"],
    en: () => `I don't have information about that yet. The festival team is the best place to ask: **${c.festival_email}** (a sample address on this demo site).`,
    ms: () => `Saya belum ada maklumat tentang itu. Cara terbaik ialah bertanya kepada pasukan festival: **${c.festival_email}** (alamat contoh di laman demo ini).`,
    buttons: () => [contact],
  },
  {
    keys: ["ticket", "tickets", "tiket", "price", "prices", "cost", "much", "harga", "berapa", "buy", "beli", "book", "early bird", "family pass", "day pass", "pass", "discount", "murah", "cheap", "free entry"],
    en: () => `Tickets for ${f.name}:\n${list(f.tickets.map((t) => `${t.type}: **${t.price}**`))}\n\nThis is a demo, so no payment is taken.`,
    ms: () => `Harga tiket ${f.name}:\n${list(f.tickets.map((t) => `${t.type}: **${t.price}**`))}\n\nIni laman demo, jadi tiada bayaran diambil.`,
    buttons: () => [tickets],
  },
  {
    keys: ["when", "date", "dates", "bila", "tarikh", "hours", "open", "close", "start", "mula", "pukul", "festival"],
    en: () => `**${f.name}** is on **${f.dates.display}**, ${f.hours} (UK time), at ${f.venue}.`,
    ms: () => `**${f.name}** berlangsung pada **12–13 Jun 2027** (Sabtu dan Ahad), 11:00–21:00 kedua-dua hari (waktu UK), di Riverside Fields, London (tempat rekaan).`,
    buttons: () => [{ label: "About the festival", target: { id: "festival" } }, tickets],
  },
  {
    keys: ["where", "venue", "location", "mana", "lokasi", "tempat", "directions", "map", "peta", "riverside"],
    en: () => `The festival is at **${f.venue}**. There's an illustrated site map on this page. Rantau UK itself is based in ${a.based_in}.`,
    ms: () => "Festival diadakan di **Riverside Fields, London** (tempat rekaan). Ada peta tapak di halaman ini. Rantau UK pula berpusat di London, dengan cawangan di seluruh UK.",
    buttons: () => [{ label: "Festival site map", target: { id: "site-map" } }],
  },
  {
    keys: ["saturday", "sabtu"],
    en: () => day(0),
    ms: () => day(0),
    buttons: () => [programme(0)],
  },
  {
    keys: ["sunday", "ahad"],
    en: () => day(1),
    ms: () => day(1),
    buttons: () => [programme(1)],
  },
  {
    keys: ["programme", "program", "schedule", "timetable", "jadual", "lineup", "line up", "acara", "whats on", "what s on"],
    en: () => `${day(0)}\n\n${day(1)}`,
    ms: () => `${day(0)}\n\n${day(1)}`,
    buttons: () => [programme()],
  },
  {
    keys: ["food", "eat", "makan", "makanan", "satay", "laksa", "nasi", "cendol", "hungry", "jalan makan"],
    en: () => `Head for **Jalan Makan**! ${highlight("Jalan Makan")}`,
    ms: () => "Pergi ke **Jalan Makan**! 60 gerai dirancang untuk 2027: nasi kandar, laksa Sarawak, satay Kajang, cendol dan banyak lagi.",
    buttons: () => [{ label: "What's on", target: { id: "whats-on" } }],
  },
  {
    keys: ["kids", "children", "child", "kanak", "budak", "toddler", "kampung kids", "family", "keluarga", "anak anak"],
    en: () => `**Kampung Kids** is for the little ones: ${highlight("Kids")} Under 12s get in free, and there's a family pass for ${f.tickets.find((t) => /family/i.test(t.type))?.price}.`,
    ms: () => `**Kampung Kids** ada aktiviti buat wau, congkak dan lukisan batik untuk kanak-kanak bawah 12 tahun. Mereka masuk percuma, dan pas keluarga berharga ${f.tickets.find((t) => /family/i.test(t.type))?.price}.`,
    buttons: () => [{ label: "What's on", target: { id: "whats-on" } }, tickets],
  },
  {
    keys: ["music", "muzik", "stage", "pentas", "concert", "konsert", "dance", "band", "bands", "perform", "performers", "performances", "sape", "dikir"],
    en: () => `On the **main stage**: ${highlight("Stage")} The headline concert is on Saturday at 20:00.`,
    ms: () => "Di **Pentas Utama**: dikir barat, muzik sape, orkestra Cina, bharatanatyam dan kumpulan muzik Malaysia. Konsert utama pada hari Sabtu, 20:00.",
    buttons: () => [programme()],
  },
  {
    keys: ["pasar malam", "night market", "pasar", "evening", "malam"],
    en: () => `**Pasar Malam:** ${highlight("Pasar")}`,
    ms: () => "**Pasar Malam:** mulai 18:00, gerai-gerai bercahaya menjadi pasar malam di bawah lampu hiasan.",
    buttons: () => [{ label: "What's on", target: { id: "whats-on" } }],
  },
  {
    keys: ["talks", "career", "careers", "kerjaya", "founder", "rantau talks", "speaker", "speakers"],
    en: () => `**Rantau Talks:** ${highlight("Talks")} The first is on Saturday at 14:00, about building a career between two countries.`,
    ms: () => "**Rantau Talks:** kisah kerjaya, pulang ke tanah air dan pengasas syarikat. Sesi pertama pada hari Sabtu, 14:00.",
    buttons: () => [programme()],
  },
  {
    keys: ["stall", "stalls", "gerai", "vendor", "sell", "jual", "trader", "booth", "berniaga"],
    en: () => "We'd love to have you! 60 stalls are planned for 2027, across Jalan Makan and the Pasar Malam. You can apply with the demo form.",
    ms: () => "Kami alu-alukan! 60 gerai dirancang untuk 2027, di Jalan Makan dan Pasar Malam. Anda boleh memohon dengan borang demo.",
    buttons: () => [{ label: "Apply for a stall", target: { form: "stall" } }],
  },
  {
    keys: ["volunteer", "volunteers", "volunteering", "sukarelawan", "help out", "mentor"],
    en: () => "Volunteers run everything here. You can help at the festival, mentor a student or join the helpline rota.",
    ms: () => "Semuanya dijalankan oleh sukarelawan. Anda boleh membantu di festival, membimbing pelajar atau menyertai jadual talian bantuan.",
    buttons: () => [{ label: "Volunteer with us", target: { form: "volunteer" } }],
  },
  {
    keys: ["join", "member", "members", "membership", "sertai", "ahli", "register", "daftar", "sign up", "signup"],
    en: () => "Membership is **free**. You get event updates and access to the welfare helpline, and everyone with a connection to Malaysia is welcome.",
    ms: () => "Keahlian adalah **percuma**. Anda akan menerima berita acara dan akses kepada talian bantuan. Sesiapa yang ada kaitan dengan Malaysia dialu-alukan.",
    buttons: () => [{ label: "Become a member", target: { form: "member" } }],
  },
  {
    keys: ["student", "students", "pelajar", "buddy", "arrival", "university", "universiti", "new here", "just arrived", "moving", "freshers"],
    en: () => "New to the UK? With the **Arrival Buddy** scheme, every new Malaysian student who signs up is paired with someone who has already been through their first British winter. Become a member to get started.",
    ms: () => "Baru sampai di UK? Melalui skim **Arrival Buddy**, setiap pelajar baharu Malaysia yang mendaftar dipadankan dengan seseorang yang sudah melalui musim sejuk pertama mereka di sini. Jadi ahli untuk bermula.",
    buttons: () => [{ label: "Become a member", target: { form: "member" } }, { label: "How it started", target: { id: "year-2017" } }],
  },
  {
    keys: ["helpline", "welfare", "support", "bantuan", "hardship", "lonely", "homesick", "kebajikan", "trouble"],
    en: () => `The volunteer-run **welfare helpline** is ${c.helpline}, and there's a small hardship fund too. The number is only a sample on this demo site. In a real emergency in the UK, call **999**.`,
    ms: () => `**Talian bantuan** yang dijalankan oleh sukarelawan ialah ${c.helpline}, dan ada juga dana bantuan kecil. Nombor ini hanya contoh di laman demo ini. Jika berlaku kecemasan sebenar di UK, hubungi **999**.`,
    buttons: () => [contact],
  },
  {
    keys: ["chapter", "chapters", "cawangan", "region", "regional", "branch", "branches", "near me", "nearest", "associations", "persatuan"],
    en: () => `We have **${a.chapters.length} regional chapters**, linking 42 associations:\n${list(a.chapters)}`,
    ms: () => `Kami ada **${a.chapters.length} cawangan**, yang menghubungkan 42 persatuan:\n${list(a.chapters)}`,
    buttons: () => [{ label: "See the map", target: { id: "chapters" } }],
  },
  {
    keys: ["committee", "jawatankuasa", "team", "leaders", "runs", "who runs", "in charge"],
    en: () => `The ${site.committee.term} committee:\n${list(site.committee.members.map((m) => `**${m.name}**, ${m.role}`))}\n\nEvery role is unpaid.`,
    ms: () => `Jawatankuasa ${site.committee.term}:\n${list(site.committee.members.map((m) => `**${m.name}**, ${m.role}`))}\n\nSemua jawatan tidak bergaji.`,
    buttons: () => [{ label: "Meet the committee", target: { id: "committee" } }],
  },
  {
    keys: ["history", "sejarah", "founded", "began", "started", "ditubuhkan", "old", "story"],
    en: () => "Rantau UK began in **1998**, when six Malaysian postgraduates started a mailing list at a kitchen table in Bloomsbury. The first Festival Rantau was in 2001, with 300 people in a church hall. Today it links 42 associations.",
    ms: () => "Rantau UK bermula pada **1998**, apabila enam pelajar pascasiswazah Malaysia memulakan senarai e-mel di meja dapur di Bloomsbury. Festival Rantau pertama diadakan pada 2001 dengan 300 orang. Kini ia menghubungkan 42 persatuan.",
    buttons: () => [{ label: "Our history", target: { id: "history" } }],
  },
  {
    keys: ["meaning", "mean", "means", "maksud", "merantau", "definition", "anak rantau"],
    en: () => a.name_meaning,
    ms: () => "'Merantau' bermaksud meninggalkan rumah untuk mencari jalan hidup di tempat orang. 'Anak rantau' ialah orang yang melakukannya, dan di UK ada puluhan ribu daripada kita.",
    buttons: () => [{ label: "About us", target: { id: "about" } }],
  },
  {
    keys: ["vision", "mission", "visi", "misi", "goal", "aim", "values", "nilai", "muhibbah", "gotong", "hormat"],
    en: () => `**Vision:** ${v.vision}\n\n**Mission:** ${v.mission}\n\n**Values:**\n${list(v.values.map((x) => `${x.name}: ${x.meaning}`))}`,
    ms: () => "**Visi:** sebuah Britain di mana setiap rakyat Malaysia berasa seperti di rumah.\n\n**Misi:** menghubungkan, menyokong dan meraikan rakyat Malaysia di seluruh UK.\n\n**Nilai:** Muhibbah, Gotong-royong dan Hormat.",
    buttons: () => [{ label: "Vision & mission", target: { id: "vision" } }],
  },
  {
    keys: ["partner", "partnership", "sponsor", "sponsorship", "penaja", "taja", "donate", "derma"],
    en: () => "Thank you! You can sponsor the festival or a community programme.",
    ms: () => "Terima kasih! Anda boleh menaja festival atau program komuniti.",
    buttons: () => [{ label: "Partner with us", target: { form: "partner" } }],
  },
  {
    keys: ["affiliate", "our society", "my society", "our association", "my association", "gabung"],
    en: () => "Campus societies and regional groups can both join the network. 42 associations already have.",
    ms: () => "Persatuan kampus dan kumpulan wilayah boleh menyertai rangkaian ini. 42 persatuan sudah pun menyertainya.",
    buttons: () => [{ label: "Affiliate your association", target: { form: "affiliate" } }],
  },
  {
    keys: ["contact", "email", "emel", "phone", "telefon", "call", "address", "alamat", "hubungi", "instagram", "tiktok", "facebook", "linkedin", "social", "talk to someone", "human"],
    en: () => `You can reach us here:\n- General: **${c.email}**\n- Festival: **${c.festival_email}**\n- Helpline: ${c.helpline}\n\nThese are sample details for a demo site.`,
    ms: () => `Hubungi kami di sini:\n- Umum: **${c.email}**\n- Festival: **${c.festival_email}**\n- Talian bantuan: ${c.helpline}\n\nIni hanya butiran contoh untuk laman demo.`,
    buttons: () => [contact],
  },
  {
    keys: ["real", "fake", "demo", "fictional", "hackathon", "betul", "rekaan", "legit"],
    en: () => "Rantau UK isn't real. It was invented for the WEB '26 hackathon, so its people, events and contact details are all fictional.",
    ms: () => "Rantau UK tidak wujud sebenarnya. Ia direka untuk hackathon WEB '26, jadi orang, acara dan butiran hubungannya semua rekaan.",
  },
  {
    keys: ["bot", "robot", "chatbot", "are you ai", "are you human", "are you a person", "who are you", "siapa awak", "siapa anda", "your name"],
    en: () => "I'm Bunga, the Rantau UK assistant: a computer helper, not a person. I can answer questions about what's on this page.",
    ms: () => "Saya Bunga, pembantu Rantau UK: pembantu komputer, bukan manusia. Saya boleh menjawab soalan tentang kandungan halaman ini.",
  },
  {
    keys: ["what is rantau", "about rantau", "apa itu rantau", "about", "tentang", "organisation", "what do you do"],
    en: () => a.summary,
    ms: () => "Rantau UK ialah rangkaian yang dijalankan oleh sukarelawan untuk menghubungkan rakyat Malaysia di Britain: pelajar, keluarga, golongan profesional dan 42 persatuan komuniti mereka.",
    buttons: () => [{ label: "About us", target: { id: "about" } }],
  },
  {
    keys: ["thanks", "thank", "thank you", "terima kasih", "tq", "cheers", "bye"],
    en: () => "You're welcome! Jumpa lagi.",
    ms: () => "Sama-sama! Jumpa lagi.",
  },
  {
    keys: ["hi", "hello", "hey", "hai", "helo", "salam", "assalamualaikum", "selamat", "good morning"],
    en: () => "Hello! Ask me about Festival Rantau, tickets, joining or the people behind Rantau UK.",
    ms: () => "Hai! Tanya saya tentang Festival Rantau, tiket, cara menyertai atau orang di sebalik Rantau UK.",
    buttons: () => [tickets],
  },
];

/** Towns people are likely to name, and the chapter that covers them. */
export const TOWNS: Record<string, string> = {
  london: "London & South East", brighton: "London & South East", oxford: "London & South East", reading: "London & South East",
  birmingham: "Midlands", nottingham: "Midlands", leicester: "Midlands", coventry: "Midlands", warwick: "Midlands",
  manchester: "North West", liverpool: "North West", lancaster: "North West",
  leeds: "Yorkshire & North East", sheffield: "Yorkshire & North East", york: "Yorkshire & North East", newcastle: "Yorkshire & North East", durham: "Yorkshire & North East",
  glasgow: "Scotland", edinburgh: "Scotland", aberdeen: "Scotland", dundee: "Scotland", scotland: "Scotland",
  cardiff: "Wales", swansea: "Wales", wales: "Wales",
  bristol: "South West", plymouth: "South West", exeter: "South West", bath: "South West",
};

function findMember(asked: string[]): Member | null {
  const about = asked.some((w) => ["who", "whos", "siapa", "director", "pengarah"].includes(w));
  const alias: Record<string, string> = { presiden: "president", bendahari: "treasurer", setiausaha: "secretary", naib: "vice" };
  const typed = asked.map((w) => alias[w] ?? w);
  let found: Member | null = null;
  let top = 0;
  for (const m of site.committee.members) {
    const names = words(m.name).filter((w) => w !== "anak");
    const roles = words(m.role).filter((w) => w !== "director" && w !== "general");
    const plain = ["president", "vice", "secretary", "treasurer"];
    let score = 0;
    for (const w of typed) {
      if (names.includes(w)) score += 3;
      else if (roles.some((r) => r === w && (about || plain.includes(r)))) score += 2;
    }
    if (score > top) {
      top = score;
      found = m;
    }
  }
  return found;
}

export function answer(question: string): Answer {
  const ms = isMalay(question);
  const asked = words(question);
  const flat = ` ${asked.join(" ")} `;

  // the best topic: whole phrases count most, then exact words, then likely typos
  let topic: Topic | null = null;
  let top = 0;
  for (const t of TOPICS) {
    let score = 0;
    for (const key of t.keys) {
      if (key.includes(" ")) score += flat.includes(` ${key} `) ? 5 : 0;
    }
    for (const w of asked) {
      const hit = t.keys.reduce((m, key) => (key.includes(" ") ? m : Math.max(m, key === w ? 4 : wordScore(w, key) === 1 ? 1 : 0)), 0);
      // "when", "where" and "festival" turn up in all sorts of questions, so a real subject beats them
      score += hit === 4 && ["festival", "when", "bila", "where", "mana", "open", "start", "about", "tentang", "hi", "hai", "hello"].includes(w) ? 2 : hit === 4 && ["sell", "jual", "stall", "gerai"].includes(w) ? 6 : hit;
    }
    if (score > top) {
      top = score;
      topic = t;
    }
  }
  // safety first: never let another topic outrank an emergency
  const urgent = TOPICS[0];
  if (urgent.keys.some((k) => flat.includes(` ${k} `))) return { text: ms ? urgent.ms() : urgent.en(), buttons: [] };

  const member = findMember(asked);
  if (member) {
    return {
      text: `**${member.name}**, ${member.role} (${member.hometown} → ${member.uk_base}). ${member.bio}\n\n“${member.quote}”`,
      buttons: [{ label: ms ? "Lihat profil" : "See their card", target: { id: `member-${memberInfo(member).slug}` } }],
    };
  }

  const milestone = site.history.milestones.find((m) => asked.includes(String(m.year)));
  if (milestone && top < 8) {
    return {
      text: `**${milestone.year}: ${milestone.title}**\n${milestone.body}`,
      buttons: [{ label: ms ? "Lihat sejarah" : "See it in our history", target: { id: `year-${milestone.year}` } }],
    };
  }

  const town = asked.find((w) => Object.hasOwn(TOWNS, w));
  if (town && (!topic || ["chapter", "buddy", "join", "venue", "about"].some((k) => topic?.keys.includes(k)))) {
    const chapter = TOWNS[town];
    const place = town.charAt(0).toUpperCase() + town.slice(1);
    const student = topic?.keys.includes("buddy") ? `${ms ? topic.ms() : topic.en()}\n\n` : "";
    return {
      text: student + (ms ? `Cawangan untuk ${place} ialah **${chapter}**.` : `The chapter for ${place} is **${chapter}**.`),
      buttons: [
        { label: ms ? "Lihat peta" : "See the map", target: { id: "chapters" } },
        { label: ms ? "Jadi ahli" : "Become a member", target: { form: "member" } },
      ],
    };
  }

  if (topic) return { text: ms ? topic.ms() : topic.en(), buttons: topic.buttons?.() ?? [] };

  const close = search(question, 3);
  if (close.length) {
    return {
      text: ms ? "Saya tak pasti, tetapi ini mungkin membantu:" : "I'm not sure about that, but these might help:",
      buttons: close.map((e) => ({ label: e.title, target: e.target })),
    };
  }
  return {
    text: ms
      ? "Maaf, saya hanya boleh membantu dengan soalan tentang Rantau UK dan Festival Rantau. Cuba tanya tentang tiket, jadual atau cara menyertai."
      : "Sorry, I can only help with Rantau UK and Festival Rantau. Try asking about tickets, the programme or how to join.",
    buttons: [contact],
  };
}
