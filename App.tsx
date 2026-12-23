import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Clock3, Flame, Instagram, MapPin, Sparkles, Sun, Moon, X } from "lucide-react";
import dayUrl from "container:///mnt/data/src/assets/58b54e8a92cc9766-image_7c4c2958789f.webp";
import nightUrl from "container:///mnt/data/src/assets/289b3b9138df8e5a-image_6e460c0115a6.webp";
import hasirUrl from "container:///mnt/data/src/assets/63e06bcc239fde3d-image_14a85f4c4cad.webp";

const IG = "https://www.instagram.com/chaykhoonehkicheh";
type Lang = "fa" | "en";
type MoodKey = "calm" | "gathering" | "romantic" | "nostalgic" | "celebration";
const MOOD_KEYS: MoodKey[] = ["calm", "gathering", "romantic", "nostalgic", "celebration"];
const MOOD_LABEL: Record<MoodKey, Record<Lang, string>> = {
  calm: { fa: "آرام", en: "Calm" },
  gathering: { fa: "دورهمی", en: "Gathering" },
  romantic: { fa: "عاشقانه", en: "Romantic" },
  nostalgic: { fa: "نوستالژیک", en: "Nostalgic" },
  celebration: { fa: "جشن", en: "Celebration" },
};

type L = Record<Lang, string>;
type Majles = { id: number; name: L; line: L; story: L; moods: MoodKey[]; includes: Record<Lang, string[]>; note: L };

const MAJLES: Majles[] = [
  { id: 1, name: { fa: "مجلس خاک سرخ", en: "The Red Earth" },
    line: { fa: "خاک سرخ هرمز زیر پا، چای کهربایی در استکان؛ شبی به رنگ جزیره.", en: "Hormuz red earth underfoot, amber tea in the glass — a night coloured by the island." },
    story: { fa: "هرمز خاکش سرخ است و غروبش سرخ‌تر. این مجلس از همان خاک شروع می‌شود؛ حصیر پهن است، سماور می‌جوشد و دود آهسته بالای سرتان می‌چرخد، مثل ابر کوچکی که راه دریا را گم کرده باشد.", en: "Hormuz soil is red, and its sunsets redder. This gathering begins on that earth: the hasir is spread, the samovar boils, and smoke drifts overhead like a small cloud that has lost its way to the sea." },
    moods: ["nostalgic", "calm"],
    includes: { fa: ["قلیون با طعم انتخابی شما", "چای دم‌کشیدهٔ سماور", "نبات و همراهی‌های کنار چای"], en: ["Hookah in a flavour of your choice", "Samovar-brewed tea", "Rock candy and tea-side bites"] },
    note: { fa: "برای اولین شب در جزیره", en: "For a first night on the island" } },
  { id: 2, name: { fa: "مجلس حصیر", en: "The Hasir" },
    line: { fa: "روی حصیر بافتهٔ نخل بنشینید؛ اینجا صندلی لازم نیست، زمین مهربان است.", en: "Sit on woven palm hasir — no chairs needed, the ground here is kind." },
    story: { fa: "حصیر، فرشِ جنوب است؛ بافته از برگ نخل و صبر. در این مجلس همه دور یک حصیر می‌نشینند، پا دراز می‌کنند و شب را مثل قدیم‌ها، روی زمین زندگی می‌کنند.", en: "Hasir is the carpet of the south, woven from palm leaf and patience. Everyone sits around one mat, stretches out, and lives the night the old way — on the ground." },
    moods: ["gathering", "nostalgic"],
    includes: { fa: ["قلیون با طعم انتخابی شما", "چای تازه‌دم", "شب‌چرهٔ جنوبی روی حصیر"], en: ["Hookah in a flavour of your choice", "Freshly brewed tea", "Southern night snacks on the mat"] },
    note: { fa: "مناسب جمع‌هایی که صمیمیت می‌خواهند", en: "For groups that want closeness" } },
  { id: 3, name: { fa: "مجلس دریا", en: "The Sea" },
    line: { fa: "بوی نمک، صدای موج و دودی که با نسیم خلیج می‌رود.", en: "Salt in the air, waves in the ear, smoke carried off on the Gulf breeze." },
    story: { fa: "دریا در هرمز هیچ‌وقت دور نیست. این مجلس برای آن‌هایی است که می‌خواهند شبشان بوی نمک بدهد؛ چای داغ، دود خنک و افقی که چراغ قایق‌ها رویش چشمک می‌زند.", en: "On Hormuz the sea is never far. This gathering is for those who want their night to smell of salt: hot tea, cool smoke, and boat lights blinking on the horizon." },
    moods: ["calm", "romantic"],
    includes: { fa: ["قلیون با طعم‌های خنک", "چای و دمنوش تازه", "همراهی‌های سبک کنار چای"], en: ["Hookah in cool flavours", "Tea and fresh herbal infusions", "Light tea-side bites"] },
    note: { fa: "برای شب‌های نسیم‌دار کنار آب", en: "For breezy nights by the water" } },
  { id: 4, name: { fa: "مجلس نخل", en: "The Palm" },
    line: { fa: "زیر سایهٔ نخل، با خرمای تازه و چای هل‌دار.", en: "Under the palm's shade, with fresh dates and cardamom tea." },
    story: { fa: "نخل در جنوب فقط درخت نیست؛ سقف است، سفره است، تقویم است. این مجلس زیر همان سقف سبز می‌گذرد؛ خرما شیرین، چای معطر و سایه‌ای که تا شب هم می‌ماند.", en: "In the south a palm is not just a tree — it is a roof, a table, a calendar. This gathering passes under that green roof: sweet dates, fragrant tea, and shade that lasts into the night." },
    moods: ["calm", "nostalgic"],
    includes: { fa: ["قلیون با طعم انتخابی شما", "چای هل‌دار", "خرمای تازه و همراهی‌های گرم"], en: ["Hookah in a flavour of your choice", "Cardamom tea", "Fresh dates and warm bites"] },
    note: { fa: "برای بعدازظهرهای کش‌دار و غروب‌های آرام", en: "For long afternoons and slow sunsets" } },
  { id: 5, name: { fa: "مجلس غروب", en: "The Sunset" },
    line: { fa: "وقتی خورشید در دریا می‌نشیند و فانوس‌ها یکی‌یکی روشن می‌شوند.", en: "When the sun sits down in the sea and the lanterns light one by one." },
    story: { fa: "غروب هرمز یک نمایش است و ما برایش صندلی چیده‌ایم. مجلس غروب از نور طلایی شروع می‌شود و به نور فانوس می‌رسد؛ درست همان لحظه‌ای که روز، شب را تحویل می‌دهد.", en: "A Hormuz sunset is a performance, and we have set out seats for it. The Sunset gathering begins in golden light and ends in lantern light — the exact moment day hands over to night." },
    moods: ["romantic", "celebration"],
    includes: { fa: ["قلیون با طعم انتخابی شما", "چای زعفرانی غروب", "شیرینی و نبات کنار چای"], en: ["Hookah in a flavour of your choice", "Sunset saffron tea", "Sweets and rock candy"] },
    note: { fa: "برای قرارهای دونفرهٔ سر غروب", en: "For two-person dates at dusk" } },
  { id: 6, name: { fa: "مجلس غار نمک", en: "The Salt Cave" },
    line: { fa: "سفید، ساکت و شگفت؛ مثل داخل یک بلور بزرگ.", en: "White, silent and strange — like sitting inside a great crystal." },
    story: { fa: "غارهای نمک هرمز جایی‌اند که سکوت، صدا دارد. این مجلس همان سکوت را به میز شما می‌آورد؛ نور کم، حرف‌های آرام و دودی که مثل مه روی نمک می‌نشیند.", en: "Hormuz's salt caves are places where silence has a sound. This gathering brings that silence to your table: low light, quiet words, and smoke settling like mist on salt." },
    moods: ["calm"],
    includes: { fa: ["قلیون با طعم لطیف انتخابی شما", "دمنوش آرام‌بخش", "همراهی‌های سبک و کم‌حرف"], en: ["Hookah in a gentle flavour of your choice", "Calming herbal infusion", "Light, quiet bites"] },
    note: { fa: "برای وقتی که از شلوغی دنیا خسته‌اید", en: "For when the world's noise is too much" } },
  { id: 7, name: { fa: "مجلس فیروزه", en: "The Turquoise" },
    line: { fa: "به رنگ آب‌های کم‌عمق جزیره؛ روشن، خنک و بیدار.", en: "The colour of the island's shallow waters — bright, cool and wide awake." },
    story: { fa: "آب دور هرمز فیروزه‌ای است و مجلس فیروزه هم همان‌قدر روشن. طعم‌های مرکباتی، چای لیمو و جمعی که خوابش نمی‌آید و تا دیر وقت می‌خندد.", en: "The water around Hormuz is turquoise, and so is this gathering: citrus flavours, lemon tea, and a group that refuses to sleep and laughs late into the night." },
    moods: ["gathering", "celebration"],
    includes: { fa: ["قلیون با طعم‌های مرکباتی", "چای لیمو", "همراهی‌های تازه کنار میز"], en: ["Hookah in citrus flavours", "Lemon tea", "Fresh bites for the table"] },
    note: { fa: "مناسب دورهمی‌هایی که تا دیر وقت طول می‌کشند", en: "For gatherings that run late" } },
  { id: 8, name: { fa: "مجلس کوه‌های رنگی", en: "The Rainbow Mountains" },
    line: { fa: "زرد، سرخ، بنفش و سفید؛ هرمز روی یک میز.", en: "Yellow, red, violet and white — Hormuz on one table." },
    story: { fa: "کوه‌های هرمز رنگی‌اند چون خاکش پر از معدن است. این مجلس جشن همان رنگ‌هاست؛ میزی پر از رنگ و طعم، برای جمع‌هایی که آمده‌اند شادی کنند.", en: "Hormuz's mountains are coloured because its earth is full of minerals. This gathering celebrates those colours: a table full of colour and flavour, for groups who came to rejoice." },
    moods: ["celebration", "gathering"],
    includes: { fa: ["قلیون با طعم انتخابی شما", "چای و دمنوش‌های رنگی", "شب‌چرهٔ مفصل و رنگارنگ"], en: ["Hookah in a flavour of your choice", "Tea and colourful infusions", "A generous, colourful night spread"] },
    note: { fa: "برای تولدها و جشن‌های کوچک", en: "For birthdays and small celebrations" } },
  { id: 9, name: { fa: "مجلس سماور", en: "The Samovar" },
    line: { fa: "قل‌قل سماور، استکان کمرباریک و حرف‌هایی که تمام نمی‌شوند.", en: "The samovar's murmur, a slim-waisted glass, and talk that never ends." },
    story: { fa: "هرجا سماور باشد، خانه همان‌جاست. این مجلس برای گفت‌وگوهای طولانی است؛ چای پشت چای، دود پشت دود و شبی که هیچ‌کس دلش نمی‌خواهد تمام شود.", en: "Wherever a samovar stands, that is home. This gathering is for long conversations: tea after tea, smoke after smoke, and a night nobody wants to end." },
    moods: ["nostalgic", "romantic"],
    includes: { fa: ["قلیون با طعم انتخابی شما", "چای دم‌کشیدهٔ سماور", "نبات و همراهی‌های سنتی"], en: ["Hookah in a flavour of your choice", "Samovar-brewed tea", "Rock candy and traditional bites"] },
    note: { fa: "برای یک گفت‌وگوی طولانیِ دونفره یا چندنفره", en: "For a long talk, two people or many" } },
  { id: 10, name: { fa: "مجلس کالو", en: "The Kallo" },
    line: { fa: "امضای خودمان؛ خاک سرخ، حصیر، دریا و فانوس، در یک شب.", en: "Our signature: red earth, hasir, sea and lanterns, in one night." },
    story: { fa: "مجلس کالو خلاصهٔ همهٔ مجلس‌هاست؛ بهترین چای، بهترین دود و همان حال‌وهوایی که برایش به کالو می‌آیید. اگر نمی‌دانید از کجا شروع کنید، از همین‌جا شروع کنید.", en: "The Kallo gathering sums up all the others: the best tea, the best smoke, and the very mood you come to Kallo for. If you don't know where to begin, begin here." },
    moods: ["celebration", "romantic", "gathering"],
    includes: { fa: ["قلیون ویژهٔ کالو", "چای مخصوص کالو", "کامل‌ترین همراهی‌های کنار میز"], en: ["Kallo's signature hookah", "Kallo's special tea", "The fullest spread for the table"] },
    note: { fa: "پیشنهاد خود کالو برای اولین شب", en: "Kallo's own suggestion for a first night" } },
];

const T = {
  brand: { fa: "کالو", en: "Kallo" },
  brandSub: { fa: "چایخونهٔ کالو", en: "Kallo Teahouse" },
  navManifesto: { fa: "کالو", en: "Kallo" },
  navRitual: { fa: "آیین چای", en: "Tea Ritual" },
  navMajles: { fa: "ده مجلس", en: "Ten Gatherings" },
  navGallery: { fa: "حال‌وهوا", en: "Mood" },
  ig: { fa: "اینستاگرام", en: "Instagram" },
  day: { fa: "روز", en: "Day" },
  night: { fa: "شب", en: "Night" },
  pullHint: { fa: "بکش تا چراغ‌ها روشن شوند", en: "Pull to turn the lights on" },
  pullHintOff: { fa: "بکش تا صبح شود", en: "Pull for morning" },
  heroKicker: { fa: "جزیرهٔ هرمز · چایخونهٔ کالو", en: "Hormuz Island · Kallo Teahouse" },
  heroLineA: { fa: "جایی که شب، ", en: "Where the night moves " },
  heroLineB: { fa: "آهسته", en: "slowly" },
  heroLineC: { fa: " می‌گذرد.", en: "." },
  heroBody: {
    fa: "اینجا فروشگاه نیست؛ ده مجلس است روی حصیر، کنار خاک سرخ و دریای فیروزه‌ای هرمز. هر مجلس یک حال‌وهوا، یک چای و یک دودِ بی‌عجله. امشب دلتان کدام شب را می‌خواهد؟",
    en: "This is not a shop. It is ten gatherings on woven hasir, beside the red earth and turquoise sea of Hormuz. Each one a mood, a tea, an unhurried smoke. Which night do you want tonight?",
  },
  heroCta: { fa: "ده مجلس را ببین", en: "See the ten gatherings" },
  manifestoTitle: { fa: "مانیفست کالو", en: "The Kallo Manifesto" },
  manifesto1a: { fa: "کالو روی حصیر پهن شده است؛", en: "Kallo is spread out on hasir;" },
  manifesto1: {
    fa: " حصیری بافته از برگ نخل، روی خاک سرخ هرمز، رو به دریایی که فیروزه‌ای است. ما عجله را دم در می‌گذاریم و کفش‌ها را کنار حصیر.",
    en: " a mat woven from palm leaf, on the red earth of Hormuz, facing a turquoise sea. We leave hurry at the door, and our shoes beside the mat.",
  },
  manifesto2: {
    fa: "اینجا منو، فهرست خرید نیست. ده مجلس داریم؛ ده جور شب. یکی برای دلتنگی، یکی برای جشن، یکی برای دو نفری که حرف‌هایشان تمام نمی‌شود. شما حال‌وهوایتان را انتخاب می‌کنید، بقیه‌اش با سماور و فانوس‌هاست.",
    en: "Here the menu is not a shopping list. We keep ten gatherings — ten kinds of night. One for longing, one for celebration, one for two people whose talk never ends. You choose the mood; the samovar and the lanterns do the rest.",
  },
  ritualTitle: { fa: "آیین چای", en: "The Tea Ritual" },
  ritualBody: {
    fa: "چای در کالو سفارش داده نمی‌شود؛ اتفاق می‌افتد. سه قدم دارد و هیچ‌کدامشان عجله‌ای نیست:",
    en: "At Kallo, tea is not ordered; it happens. It has three steps, and none of them is in a hurry:",
  },
  ritual: [
    { t: { fa: "دم‌کشیدن", en: "Brewing" }, d: { fa: "سماور به قل‌قل می‌افتد و چای، وقت خودش را می‌گیرد. ما هم همین‌طور.", en: "The samovar begins to murmur and the tea takes its time. So do we." } },
    { t: { fa: "ریختن", en: "Pouring" }, d: { fa: "استکان کمرباریک، رنگ کهربایی و بخاری که صورت را گرم می‌کند.", en: "A slim-waisted glass, an amber colour, and steam that warms the face." } },
    { t: { fa: "ماندن", en: "Staying" }, d: { fa: "اولین جرعه برای تشنگی است، بقیه‌اش برای حرف. تا وقتی حرف هست، چای هم هست.", en: "The first sip is for thirst; the rest is for talk. While there is talk, there is tea." } },
  ],
  majlesTitle: { fa: "ده مجلس", en: "Ten Gatherings" },
  majlesBody: {
    fa: "ده پکیج، ده شبِ متفاوت. اول بگویید امشب چه حالی دارید تا مجلس‌های همان حال را جلویتان بگذاریم.",
    en: "Ten packages, ten different nights. First tell us tonight's mood, and we will lay out the gatherings that match it.",
  },
  allNights: { fa: "همهٔ شب‌ها", en: "All nights" },
  nightOf: { fa: "شبِ", en: "" },
  allShown: { fa: "هر ده مجلس پیش روی شماست؛ از خاک سرخ تا خودِ کالو.", en: "All ten gatherings are before you — from Red Earth to Kallo itself." },
  moodShown: { fa: "برای یک شبِ %s، این مجلس‌ها را کنار گذاشته‌ایم:", en: "For a %s night, we have set these aside:" },
  sideTitle: { fa: "فانوس‌ها که روشن شوند…", en: "When the lanterns light…" },
  sideBody: {
    fa: "در هر مجلس، قلیون و چای با هم می‌آیند؛ مثل دو رفیق قدیمی. دکمهٔ روز و شب بالای صفحه را بکشید تا ببینید.",
    en: "In every gathering, hookah and tea arrive together, like two old friends. Pull the day–night cord above and see.",
  },
  galleryTitle: { fa: "حال‌وهوای کالو", en: "The Mood of Kallo" },
  galleryBody: { fa: "سه قاب از یک جزیره. روی هرکدام بزنید تا نزدیک‌تر ببینیدش.", en: "Three frames from one island. Tap any of them to see it closer." },
  seeFrame: { fa: "دیدن قاب", en: "View frame" },
  footerTitle: { fa: "شب‌تان بخیر", en: "Good night to you" },
  footerBody: {
    fa: "برای رزرو هر مجلس، کافی است در اینستاگرام پیام بدهید و اسم مجلس را بگویید.",
    en: "To reserve a gathering, just message us on Instagram and name the gathering.",
  },
  footerCta: { fa: "پیام در اینستاگرام", en: "Message on Instagram" },
  address: { fa: "آدرس:", en: "Address:" },
  addressVal: { fa: "قابل ویرایش — نشانی کالو در هرمز اینجا می‌آید", en: "Editable — Kallo's address on Hormuz goes here" },
  hours: { fa: "ساعت کاری:", en: "Hours:" },
  hoursVal: { fa: "قابل ویرایش — مثلاً هر شب تا دیر وقت", en: "Editable — e.g. every night, late" },
  preview: { fa: "پیش‌نمایش — نام و جزئیات پکیج‌ها نمونه‌اند و قابل تغییرند.", en: "Preview — package names and details are placeholders and can change." },
  ofTen: { fa: "از", en: "of" },
  gatheringWord: { fa: "مجلس", en: "Gathering" },
  whatHappens: { fa: "در این مجلس چه می‌گذرد؟", en: "What happens in this gathering?" },
  reserve: { fa: "برای رزرو این مجلس، در اینستاگرام پیام بده", en: "Message on Instagram to reserve this gathering" },
  prev: { fa: "مجلس قبلی", en: "Previous" },
  next: { fa: "مجلس بعدی", en: "Next" },
  close: { fa: "بستن", en: "Close" },
} satisfies Record<string, unknown>;

const GALLERY = [
  { word: { fa: "ساحل سرخ", en: "Red Shore" }, caption: { fa: "حصیر و چای روی خاک سرخ هرمز", en: "Hasir and tea on Hormuz's red earth" }, img: dayUrl },
  { word: { fa: "فانوس", en: "Lanterns" }, caption: { fa: "تراس کالو، وقتی چراغ‌ها روشن می‌شوند", en: "Kallo's terrace when the lights come on" }, img: nightUrl },
  { word: { fa: "حصیر", en: "Hasir" }, caption: { fa: "بافت نخل؛ فرشِ جنوب", en: "Woven palm — the carpet of the south" }, img: hasirUrl },
];

const STARS = [
  [6, 12], [14, 30], [22, 8], [31, 20], [40, 6], [48, 16], [57, 9], [65, 24],
  [73, 7], [81, 18], [89, 10], [95, 28], [18, 44], [70, 40], [88, 46], [36, 36],
] as const;

function num(n: number, lang: Lang) {
  const s = String(n).padStart(2, "0");
  return lang === "fa" ? s.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]) : s;
}

function Lantern({ cord, delay, size = 34 }: { cord: number; delay: number; size?: number }) {
  return (
    <div className="lantern-wrap lantern-sway" style={{ animationDelay: `${delay * 0.7}s` }} aria-hidden="true">
      <div className="lantern-cord" style={{ height: cord }} />
      <div className="lantern-body" style={{ width: size }}>
        <div className="lantern-halo" style={{ transitionDelay: `${delay}ms` }} />
        <svg viewBox="0 0 40 56" width={size} height={size * 1.4} className="relative block">
          <rect x="15" y="0" width="10" height="5" rx="2" fill="#8a5a2b" />
          <path d="M8 10 Q20 3 32 10 L30 15 L10 15 Z" fill="#a9713a" />
          <path className="lantern-glass" style={{ transitionDelay: `${delay}ms` }} d="M10 15 L30 15 L33 38 Q20 46 7 38 Z" />
          <path d="M14 15 L12 40 M20 15 L20 43 M26 15 L28 40" stroke="#7c4d20" strokeWidth="1.6" fill="none" />
          <path d="M7 38 Q20 46 33 38 L30 44 Q20 49 10 44 Z" fill="#a9713a" />
          <circle cx="20" cy="52" r="2.6" fill="#c0392b" />
        </svg>
      </div>
    </div>
  );
}

function LanternRow({ count = 7, className = "" }: { count?: number; className?: string }) {
  const cords = [54, 96, 38, 120, 66, 104, 44, 88, 58];
  return (
    <div className={`pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between px-3 sm:px-8 ${className}`} aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <Lantern key={i} cord={cords[i % cords.length]} delay={i * 160} size={i % 2 ? 30 : 38} />
      ))}
    </div>
  );
}

function HasirStrip() {
  return (
    <div aria-hidden="true" className="h-[22px] w-full border-y border-[var(--line)]"
      style={{ backgroundImage: `url(${hasirUrl})`, backgroundSize: "180px auto", backgroundRepeat: "repeat-x", backgroundPosition: "center" }} />
  );
}

function useReveal(deps: unknown[]) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current; if (!root) return;
    const els = root.querySelectorAll(".reveal:not(.is-in)");
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: 0.1 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return ref;
}

export default function App() {
  const [lang, setLang] = useState<Lang>("fa");
  const [night, setNight] = useState(false);
  const [flicker, setFlicker] = useState(false);
  const [pulling, setPulling] = useState(false);
  const [mood, setMood] = useState<MoodKey | "all">("all");
  const [open, setOpen] = useState<Majles | null>(null);
  const [lightbox, setLightbox] = useState<(typeof GALLERY)[number] | null>(null);
  const rootRef = useReveal([lang]);
  const timers = useRef<number[]>([]);

  const t = (k: keyof typeof T) => (T[k] as L)[lang];
  const shown = useMemo(() => (mood === "all" ? MAJLES : MAJLES.filter((m) => m.moods.includes(mood))), [mood]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(null); setLightbox(null); } };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); timers.current.forEach(clearTimeout); };
  }, []);

  const toggleTheme = () => {
    setPulling(true);
    timers.current.push(window.setTimeout(() => setPulling(false), 560));
    if (!night) {
      // lights come on: flicker first, lanterns catch one by one
      setNight(true);
      setFlicker(true);
      timers.current.push(window.setTimeout(() => setFlicker(false), 1000));
    } else {
      setNight(false);
    }
  };

  const displayFont = lang === "fa" ? "font-nastaliq" : "font-display";

  return (
    <div dir={lang === "fa" ? "rtl" : "ltr"} lang={lang} data-safe-area-inset-root
      className={`kallo-shell min-h-screen overflow-x-clip ${night ? "theme-night" : "theme-day"} ${flicker ? "flickering" : ""}`}
      style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}>
      <div ref={rootRef}>

        {/* header */}
        <header data-safe-area-sticky-top className="sticky z-40 border-b border-[var(--line)] backdrop-blur-md"
          style={{ top: "var(--safe-area-inset-top)", background: "var(--header)" }}>
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2.5 sm:px-5">
            <a href="#top" className={`${displayFont} text-2xl leading-relaxed text-[var(--accent)] sm:text-3xl`}>
              {t("brand")}<span className="mx-2 text-base text-[var(--ink-dim)]">{lang === "fa" ? "Kallo" : "کالو"}</span>
            </a>
            <nav className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[var(--ink-dim)] sm:gap-x-5">
              <a className="hover:text-[var(--accent)]" href="#manifesto">{t("navManifesto")}</a>
              <a className="hidden hover:text-[var(--accent)] sm:inline" href="#ayin">{t("navRitual")}</a>
              <a className="hover:text-[var(--accent)]" href="#majles">{t("navMajles")}</a>
              <a className="hidden hover:text-[var(--accent)] sm:inline" href="#gallery">{t("navGallery")}</a>
              {/* language toggle */}
              <span className="inline-flex overflow-hidden rounded-full border border-[var(--line)]" role="group" aria-label="Language / زبان">
                {(["fa", "en"] as Lang[]).map((l) => (
                  <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l}
                    className={`px-3 py-1 text-xs font-bold ${lang === l ? "bg-[var(--accent)] text-[var(--on-accent)]" : "text-[var(--ink-dim)] hover:text-[var(--accent)]"}`}>
                    {l === "fa" ? "فا" : "EN"}
                  </button>
                ))}
              </span>
              <a href={IG} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-3 py-1 text-[var(--accent)] hover:bg-[color-mix(in_srgb,var(--accent)_12%,transparent)]">
                <Instagram size={15} /> {t("ig")}
              </a>
            </nav>
          </div>
        </header>

        {/* hero */}
        <section id="top" className="relative overflow-hidden">
          <img src={dayUrl} alt={lang === "fa" ? "ساحل سرخ هرمز با حصیر و چای در روز" : "Hormuz red shore with hasir and tea by day"}
            className="hero-img absolute inset-0 h-full w-full object-cover" style={{ opacity: night ? 0 : 1 }} />
          <img src={nightUrl} alt={lang === "fa" ? "تراس کالو در شب با فانوس‌های روشن" : "Kallo terrace at night with lanterns lit"}
            className="hero-img hero-night-img absolute inset-0 h-full w-full object-cover" style={{ opacity: night ? 1 : 0 }} />
          <div className="absolute inset-0" style={{ background: "var(--hero-veil)" }} />
          {/* stars */}
          <div className="absolute inset-0" aria-hidden="true">
            {STARS.map(([x, y], i) => (
              <span key={i} className="star" style={{ left: `${x}%`, top: `${y}%`, width: i % 3 ? 3 : 5, height: i % 3 ? 3 : 5, transitionDelay: `${i * 90}ms`, animationDelay: `${i * 0.35}s` }} />
            ))}
          </div>
          <LanternRow count={7} />
          <div className="steam" style={{ insetInlineStart: "16%" }} />
          <div className="steam" style={{ insetInlineStart: "62%", animationDelay: "3.5s" }} />

          {/* pull-cord switch */}
          <div className="absolute top-0 z-30 flex flex-col items-center" style={{ insetInlineEnd: "clamp(.75rem,4vw,3rem)" }}>
            <button onClick={toggleTheme} aria-pressed={night}
              aria-label={night ? t("pullHintOff") : t("pullHint")}
              className="group flex flex-col items-center focus:outline-none">
              <span className={`flex flex-col items-center ${pulling ? "pulling" : ""}`}>
                <span className="block w-[3px] bg-[repeating-linear-gradient(to_bottom,rgba(120,80,40,.9)_0_6px,rgba(120,80,40,.3)_6px_11px)]" style={{ height: 92 }} />
                <span className={`relative -mt-1 flex h-14 w-14 items-center justify-center rounded-full border-2 shadow-lg ${night
                  ? "border-[#ffc266] bg-[#3a2a12] text-[#ffc266] shadow-[0_0_34px_10px_rgba(255,180,80,.55)]"
                  : "border-[rgba(122,74,38,.5)] bg-[#f8edd3] text-[#b23a1f]"}`}>
                  {night ? <Moon size={24} /> : <Sun size={24} />}
                </span>
                <span className="mt-2 rounded-full border border-[var(--line)] bg-[var(--header)] px-3 py-0.5 text-sm font-bold text-[var(--ink)] backdrop-blur-sm">
                  {night ? t("night") : t("day")} · {night ? "Night" : "Day"}
                </span>
              </span>
            </button>
            <span className="mt-1.5 max-w-[9rem] text-center text-[11px] leading-4 text-[var(--ink-dim)]">{night ? t("pullHintOff") : t("pullHint")}</span>
          </div>

          <div className="relative z-10 mx-auto flex min-h-[94svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-44">
            <p className="mb-1 flex items-center gap-2 text-sm font-medium tracking-wide text-[var(--accent)]">
              <MapPin size={16} /> {t("heroKicker")}
            </p>
            <h1 className={`${displayFont} text-[clamp(5rem,20vw,13rem)] leading-[1.2] text-[var(--ink)] drop-shadow-[0_6px_30px_rgba(0,0,0,.25)]`}>
              {t("brand")}
            </h1>
            <p className="mt-1 max-w-xl text-[clamp(1.25rem,4vw,2rem)] font-light leading-relaxed">
              {t("heroLineA")}<span className="font-bold text-[var(--accent)]">{t("heroLineB")}</span>{t("heroLineC")}
            </p>
            <p className="mt-4 max-w-lg leading-8 text-[var(--ink-dim)]">{t("heroBody")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#majles" className="rounded-full bg-[var(--accent)] px-6 py-3 font-bold text-[var(--on-accent)] hover:bg-[var(--accent2)]">{t("heroCta")}</a>
              <a href={IG} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--header)] px-6 py-3 backdrop-blur-sm hover:text-[var(--accent)]">
                <Instagram size={17} /> <span dir="ltr">@chaykhoonehkicheh</span>
              </a>
            </div>
          </div>
        </section>

        <HasirStrip />

        {/* gathering names strip */}
        <div className="bg-[var(--bg2)] px-5 py-4" aria-hidden="true">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[var(--ink-dim)]">
            {MAJLES.map((m) => (
              <span key={m.id} className="flex items-center gap-6"><span>{m.name[lang]}</span><Sparkles size={12} className="text-[var(--accent)]" /></span>
            ))}
          </div>
        </div>

        {/* manifesto */}
        <section id="manifesto" className="relative overflow-hidden">
          <div aria-hidden="true" className="absolute inset-0 opacity-[.14]" style={{ backgroundImage: `url(${hasirUrl})`, backgroundSize: "340px auto" }} />
          <div className="relative mx-auto max-w-6xl px-5 py-20 sm:py-28">
            <div className="reveal grid gap-10 md:grid-cols-[1fr_2fr]">
              <h2 className={`${displayFont} text-4xl leading-relaxed text-[var(--accent)] sm:text-5xl`}>{t("manifestoTitle")}</h2>
              <div className="space-y-6 text-lg font-light leading-10 text-[var(--ink-dim)]">
                <p><span className="font-bold text-[var(--ink)]">{t("manifesto1a")}</span>{t("manifesto1")}</p>
                <p>{t("manifesto2")}</p>
              </div>
            </div>
          </div>
        </section>

        {/* tea ritual */}
        <section id="ayin" className="border-y border-[var(--line)] bg-[var(--bg2)]">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 sm:py-24 lg:grid-cols-2">
            <div className="reveal relative overflow-hidden rounded-[2rem] border border-[var(--line)]" style={{ boxShadow: "var(--card-shadow)" }}>
              <img src={night ? nightUrl : dayUrl} alt={lang === "fa" ? "چای روی حصیر در کالو" : "Tea on hasir at Kallo"}
                className="hero-img aspect-[4/5] w-full object-cover sm:aspect-[5/4] lg:aspect-[4/5]" />
              <div className="steam" style={{ insetInlineStart: "30%" }} />
            </div>
            <div className="reveal">
              <h2 className={`${displayFont} text-4xl leading-relaxed sm:text-5xl`}>{t("ritualTitle")}</h2>
              <p className="mt-4 leading-9 text-[var(--ink-dim)]">{t("ritualBody")}</p>
              <ol className="mt-8">
                {T.ritual.map((s, i) => (
                  <li key={i} className="flex gap-5 border-t border-[var(--line)] py-5 last:border-b">
                    <span className={`${displayFont} text-3xl leading-none text-[var(--accent)]`}>{num(i + 1, lang)}</span>
                    <div>
                      <h3 className="font-bold">{s.t[lang]}</h3>
                      <p className="mt-1 leading-8 text-[var(--ink-dim)]">{s.d[lang]}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ten gatherings */}
        <section id="majles" className="relative mx-auto max-w-6xl px-5 py-20 sm:py-28">
          <div className="reveal flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className={`${displayFont} text-[clamp(2.8rem,9vw,5rem)] leading-relaxed`}>{t("majlesTitle")}</h2>
              <p className="mt-2 max-w-xl leading-9 text-[var(--ink-dim)]">{t("majlesBody")}</p>
            </div>
            <Flame className="hidden text-[var(--accent)] sm:block" size={44} strokeWidth={1.2} />
          </div>

          <div className="reveal mt-10 flex flex-wrap gap-2.5" role="group" aria-label={lang === "fa" ? "انتخاب حال‌وهوا" : "Choose a mood"}>
            <button onClick={() => setMood("all")} aria-pressed={mood === "all"}
              className={`rounded-full border px-5 py-2.5 transition ${mood === "all" ? "border-[var(--accent)] bg-[var(--accent)] font-bold text-[var(--on-accent)]" : "border-[var(--line)] text-[var(--ink-dim)] hover:border-[var(--accent)] hover:text-[var(--accent)]"}`}>
              {t("allNights")}
            </button>
            {MOOD_KEYS.map((m) => (
              <button key={m} onClick={() => setMood(m)} aria-pressed={mood === m}
                className={`rounded-full border px-5 py-2.5 transition ${mood === m ? "border-[var(--accent)] bg-[var(--accent)] font-bold text-[var(--on-accent)]" : "border-[var(--line)] text-[var(--ink-dim)] hover:border-[var(--accent)] hover:text-[var(--accent)]"}`}>
                {lang === "fa" ? `شبِ ${MOOD_LABEL[m].fa}` : `${MOOD_LABEL[m].en} night`}
              </button>
            ))}
          </div>
          <p key={mood + lang} className="fade-up mt-5 text-[var(--accent)]" aria-live="polite">
            {mood === "all" ? t("allShown") : t("moodShown").replace("%s", MOOD_LABEL[mood][lang])}
          </p>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_320px]">
            <div key={mood + lang}>
              {shown.map((m, i) => (
                <button key={m.id} onClick={() => setOpen(m)}
                  className="majles-row fade-up group flex w-full items-start gap-4 border-t border-[var(--line)] px-2 py-6 text-start last:border-b sm:gap-7 sm:px-4"
                  style={{ animationDelay: `${i * 70}ms` }}>
                  <span className={`${displayFont} pt-1 text-3xl leading-none text-[var(--accent)] sm:text-4xl`}>{num(m.id, lang)}</span>
                  <span className="min-w-0 flex-1">
                    <span className="majles-name block text-[clamp(1.5rem,5vw,2.4rem)] font-extrabold leading-snug">{m.name[lang]}</span>
                    <span className="mt-1.5 block leading-8 text-[var(--ink-dim)] [overflow-wrap:anywhere]">{m.line[lang]}</span>
                    <span className="mt-3 flex flex-wrap gap-2">
                      {m.moods.map((k) => (
                        <span key={k} className={`rounded-full border px-3 py-0.5 text-xs ${mood === k ? "border-[var(--accent)] text-[var(--accent)]" : "border-[var(--line)] text-[var(--ink-dim)]"}`}>{MOOD_LABEL[k][lang]}</span>
                      ))}
                    </span>
                  </span>
                  <ArrowUpRight className={`mt-2 shrink-0 text-[var(--accent)] ${lang === "fa" ? "-scale-x-100" : ""}`} size={24} />
                </button>
              ))}
            </div>

            <aside className="reveal relative">
              <div className="sticky top-28 overflow-hidden rounded-[2rem] border border-[var(--line)]" style={{ boxShadow: "var(--card-shadow)" }}>
                <img src={night ? nightUrl : dayUrl} alt={lang === "fa" ? "کالو در هرمز" : "Kallo on Hormuz"}
                  className="hero-img aspect-[16/10] w-full object-cover lg:aspect-[3/4]" />
                <LanternRow count={3} className="px-6" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgba(20,12,6,.88)] to-transparent p-6 pt-16 text-[#f6e8c8]">
                  <p className={`${displayFont} text-2xl leading-relaxed text-[#ffc266]`}>{t("sideTitle")}</p>
                  <p className="mt-1 text-sm leading-7 opacity-90">{t("sideBody")}</p>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <HasirStrip />

        {/* gallery */}
        <section id="gallery" className="relative overflow-hidden bg-[var(--bg2)]">
          <LanternRow count={5} />
          <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-36 sm:pb-24">
            <h2 className={`reveal ${displayFont} text-4xl leading-relaxed sm:text-5xl`}>{t("galleryTitle")}</h2>
            <p className="reveal mt-3 max-w-xl leading-9 text-[var(--ink-dim)]">{t("galleryBody")}</p>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {GALLERY.map((g, i) => (
                <button key={g.word.en} onClick={() => setLightbox(g)}
                  className="reveal group relative overflow-hidden rounded-[1.6rem] border border-[var(--line)] bg-[var(--panel)] text-start hover:border-[var(--accent)]"
                  style={{ transitionDelay: `${i * 80}ms`, boxShadow: "var(--card-shadow)" }}>
                  <img src={g.img} alt={g.caption[lang]} className="aspect-[4/3] w-full object-cover" />
                  <span className="block p-6">
                    <span className={`${displayFont} block text-4xl leading-relaxed group-hover:text-[var(--accent)]`}>{g.word[lang]}</span>
                    <span className="mt-2 block leading-8 text-[var(--ink-dim)]">{g.caption[lang]}</span>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm text-[var(--accent)]">{t("seeFrame")} <ArrowUpRight size={15} className={lang === "fa" ? "-scale-x-100" : ""} /></span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* footer */}
        <footer className="mx-auto max-w-6xl px-5 py-16">
          <div className="flex flex-wrap items-start justify-between gap-10">
            <div>
              <p className={`${displayFont} text-4xl leading-relaxed text-[var(--accent)]`}>{t("footerTitle")}</p>
              <p className="mt-2 max-w-sm leading-8 text-[var(--ink-dim)]">{t("footerBody")}</p>
              <a href={IG} target="_blank" rel="noopener" className="mt-5 inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 font-bold text-[var(--on-accent)] hover:bg-[var(--accent2)]">
                <Instagram size={18} /> {t("footerCta")}
              </a>
            </div>
            <div className="space-y-4 text-[var(--ink-dim)]">
              <p className="flex flex-wrap items-center gap-2"><MapPin size={17} className="text-[var(--accent)]" /> {t("address")} <span className="text-[var(--ink)]">{t("addressVal")}</span></p>
              <p className="flex flex-wrap items-center gap-2"><Clock3 size={17} className="text-[var(--accent)]" /> {t("hours")} <span className="text-[var(--ink)]">{t("hoursVal")}</span></p>
              <p dir="ltr" className={lang === "fa" ? "text-left" : ""}><a href={IG} target="_blank" rel="noopener" className="hover:text-[var(--accent)]">@chaykhoonehkicheh</a></p>
            </div>
          </div>
          <p className="mt-14 border-t border-[var(--line)] pt-6 text-center text-xs leading-6 text-[var(--ink-dim)]">{t("preview")}</p>
        </footer>
      </div>

      {/* gathering detail */}
      {open && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[rgba(10,8,20,.72)] px-4 pb-6 pt-[max(1rem,var(--safe-area-inset-top))] backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={open.name[lang]}
          onClick={() => setOpen(null)}>
          <div className="flex min-h-full items-center justify-center">
            <div className="fade-up relative w-full max-w-lg overflow-hidden rounded-[1.8rem] border border-[var(--line)] bg-[var(--bg2)] shadow-2xl" style={{ boxShadow: "var(--card-shadow)" }}
              onClick={(e) => e.stopPropagation()}>
              <div aria-hidden="true" className="h-[18px] w-full" style={{ backgroundImage: `url(${hasirUrl})`, backgroundSize: "160px auto", backgroundRepeat: "repeat-x", backgroundPosition: "center" }} />
              <div className="relative p-7 sm:p-9">
                <LanternRow count={3} className="px-10 opacity-90" />
                <button onClick={() => setOpen(null)} aria-label={t("close")} className="absolute end-5 top-5 z-10 rounded-full border border-[var(--line)] bg-[var(--bg2)] p-2 text-[var(--ink-dim)] hover:text-[var(--accent)]"><X size={18} /></button>
                <p className={`${displayFont} pt-16 text-2xl leading-relaxed text-[var(--accent)]`}>
                  {t("gatheringWord")} {num(open.id, lang)} {t("ofTen")} {num(10, lang)}
                </p>
                <h3 className="mt-2 text-4xl font-black leading-snug">{open.name[lang]}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {open.moods.map((k) => <span key={k} className="rounded-full border border-[var(--line)] px-3 py-0.5 text-xs text-[var(--accent)]">{lang === "fa" ? `شبِ ${MOOD_LABEL[k].fa}` : `${MOOD_LABEL[k].en} night`}</span>)}
                </div>
                <p className="mt-5 leading-9 text-[var(--ink-dim)]">{open.story[lang]}</p>
                <h4 className="mt-7 font-bold text-[var(--accent)]">{t("whatHappens")}</h4>
                <ul className="mt-3 space-y-2.5">
                  {open.includes[lang].map((s) => (
                    <li key={s} className="flex items-start gap-2.5 leading-8 text-[var(--ink-dim)]">
                      <Sparkles size={15} className="mt-2 shrink-0 text-[var(--accent)]" /> {s}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 rounded-2xl border border-[var(--line)] bg-[color-mix(in_srgb,var(--accent)_8%,transparent)] px-4 py-3 leading-8">{open.note[lang]}</p>
                <a href={IG} target="_blank" rel="noopener" className="mt-7 flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3.5 text-center font-bold text-[var(--on-accent)] hover:bg-[var(--accent2)]">
                  <Instagram size={18} /> {t("reserve")}
                </a>
                <div className="mt-5 flex items-center justify-between text-sm">
                  <button className="text-[var(--ink-dim)] hover:text-[var(--accent)]" onClick={() => setOpen(MAJLES[(open.id - 2 + 10) % 10])}>{t("prev")}</button>
                  <button className="text-[var(--ink-dim)] hover:text-[var(--accent)]" onClick={() => setOpen(MAJLES[open.id % 10])}>{t("next")}</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* lightbox */}
      {lightbox && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[rgba(10,8,20,.92)] px-4 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]" role="dialog" aria-modal="true" aria-label={lightbox.caption[lang]}
          onClick={() => setLightbox(null)}>
          <div className="flex min-h-full flex-col items-center justify-center">
            <img src={lightbox.img} alt={lightbox.caption[lang]} className="fade-up max-h-[calc(100dvh-var(--safe-area-inset-top)-6rem)] w-auto max-w-full rounded-[1.4rem] border border-[var(--line)] object-contain" />
            <p className="mt-4 flex flex-wrap items-center justify-center gap-4 text-[#e8dcc0]">
              <span className={`${displayFont} text-2xl text-[#ffc266]`}>{lightbox.word[lang]}</span> {lightbox.caption[lang]}
              <button onClick={() => setLightbox(null)} aria-label={t("close")} className="rounded-full border border-[rgba(255,194,102,.4)] p-2 hover:text-[#ffc266]"><X size={17} /></button>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
