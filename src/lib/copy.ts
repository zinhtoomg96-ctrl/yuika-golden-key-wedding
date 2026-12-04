export const WEDDING_AT = "2027-03-21T17:30:00+09:00";

export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=NEEDS%E9%9D%92%E5%B1%B1+by+T%26G+WEDDING+%E6%9D%B1%E4%BA%AC%E9%83%BD%E6%B8%AF%E5%8C%BA%E5%8D%97%E9%9D%92%E5%B1%B14%E4%B8%81%E7%9B%AE9-26";

export const VENUE = "NEEDS青山 by T&G WEDDING";

export const ADDRESS_JA = "〒107-0062 東京都港区南青山４丁目９−２６";

export const ADDRESS_EN = "Minami-Aoyama 4-9-26, Minato-ku, Tokyo 107-0062";

export const FORMAL_MY = `ရန်ကုန်တိုင်းဒေသကြီး၊ ဒလမြို့နယ်နေ
ဦး--- နှင့် ဒေါ် ---
တို့၏သား
မောင်ကိုကို
နှင့်
ရန်ကုန်တိုင်းဒေသကြီး၊ သန်လျင်မြို့နယ်နေ
ဦး--- နှင့် ဒေါ် ---
တို့၏သမီး
မချစ်ချစ်
တို့၏
မင်္ဂလာပွဲသို့ ကြွရောက်
ချီးမြှင့်ပေးပါရန်
ခင်မင်ရင်းနှီးစွာ
ဖိတ်ကြားအပ်ပါသည်။`;

export const FORMAL_JA = `謹啓

皆様におかれましては
ますますご清祥のこととお慶び申し上げます

このたび　私たちは結婚をすることになりました
つきましては　日頃お世話になっております皆様に
感謝を込めて　ささやかな小宴を催したく存じます

ご多用中　誠に恐縮ではございますが
ぜひご出席をいただきたく　ご案内申し上げます

謹白
KO KO
CHIT CHIT`;

export const FORMAL_EN = `Together with their families,
U --- & Daw --- (Dala Township, Yangon)
and
U --- & Daw --- (Thanlyin Township, Yangon)
cordially request the honor of your presence at the wedding celebration of
KO KO & CHIT CHIT`;

export const PALETTE = [
  { id: "champagne", hex: "#E5D1B8", en: "Champagne", my: "ရှန်ပိန်", ja: "シャンパン" },
  { id: "gold", hex: "#C5A059", en: "Gold", my: "ရွှေ", ja: "ゴールド" },
  { id: "slate", hex: "#9BB0C1", en: "Slate Blue", my: "စလိတ်အပြာ", ja: "スレートブルー" },
  { id: "sage", hex: "#B5C0B7", en: "Sage", my: "ဆေ့ဂျ်", ja: "セージ" },
] as const;

export type Language = "en" | "my" | "ja";

export const copy = {
  en: {
    kicker: "The Wedding of",
    couple: "KO KO & CHIT CHIT",
    dateLine: "Sunday, March 21, 2027",
    placeLine: "Tokyo",
    units: ["Days", "Hours", "Min", "Sec"] as const,
    scroll: "Open the invitation",
    formalEyebrow: "A letter",
    formalTitle: "Formal Invitation",
    formal: FORMAL_EN,
    venueEyebrow: "The afternoon",
    venueTitle: "Timeline & Venue",
    schedule: `Reception 17:30 • ${VENUE}`,
    beats: [
      { time: "17:30", title: "Reception", detail: "Doors open for the celebration" },
      { time: "Venue", title: VENUE, detail: "Minami-Aoyama, Minato-ku" },
      { time: "Address", title: "4-9-26", detail: "Minami-Aoyama, Minato-ku, Tokyo" },
    ],
    addressLabel: "Address",
    address: `${ADDRESS_EN}\n${ADDRESS_JA}`,
    maps: "Open in Google Maps",
    galleryEyebrow: "Photographs",
    galleryTitle: "Our Precious Moments",
    galleryPrev: "Previous photograph",
    galleryNext: "Next photograph",
    galleryOpen: "View photograph",
    galleryClose: "Close photograph",
    dressEyebrow: "Attire",
    dressTitle: "Dress Code",
    dressLead: "A quiet palette of champagne, gold, slate blue, and sage.",
    dressChosen: "Chosen",
    rsvpEyebrow: "Your reply",
    rsvpTitle: "Kindly reply",
    rsvpLead: "Tell us whether you will be with us on the twenty-first.",
    fullName: "Guest Full Name",
    phone: "Phone / LINE ID",
    phoneHint: "Phone number or LINE ID",
    groom: "Groom's Side",
    bride: "Bride's Side",
    accept: "Joyfully Accepts",
    decline: "Regretfully Declines",
    guestCount: "Number of Guests",
    diet: "Dietary Preferences / Allergies",
    dietHint: "e.g., No Pork, Halal, Vegetarian, None",
    wishes: "Wishes & Blessings for the Couple",
    send: "Send reply",
    thanks: "Your reply is sealed with the golden key.",
    thanksLead: "KO KO & CHIT CHIT will be so glad to know.",
    mute: "Mute music",
    unmute: "Unmute music",
  },
  my: {
    kicker: "မင်္ဂလာပွဲ",
    couple: "မောင်ကိုကို & မချစ်ချစ်",
    dateLine: "၂၀၂၇ ခုနှစ်၊ မတ်လ ၂၁ ရက်၊ တနင်္ဂနွေနေ့",
    placeLine: "တိုကျို",
    units: ["ရက်", "နာရီ", "မိနစ်", "စက္ကန့်"] as const,
    scroll: "ဖိတ်ကြားလွှာကို ဖွင့်ပါ",
    formalEyebrow: "ဖိတ်စာ",
    formalTitle: "မင်္ဂလာဖိတ်ကြားလွှာ",
    formal: FORMAL_MY,
    venueEyebrow: "နေ့လည်ခင်း",
    venueTitle: "အချိန်ဇယားနှင့် နေရာ",
    schedule: `ဧည့်ခံပွဲ ၁၇:၃၀ • ${VENUE}`,
    beats: [
      { time: "၁၇:၃၀", title: "ဧည့်ခံပွဲ", detail: "မင်္ဂလာပွဲခန်းမသို့ ကြိုဆိုပါသည်" },
      { time: "နေရာ", title: VENUE, detail: "Minami-Aoyama, Minato-ku" },
      { time: "လိပ်စာ", title: "4-9-26", detail: "Minami-Aoyama, Minato-ku, Tokyo" },
    ],
    addressLabel: "လိပ်စာ",
    address: `${ADDRESS_JA}\n${ADDRESS_EN}`,
    maps: "Google Maps တွင် ဖွင့်ရန်",
    galleryEyebrow: "ဓာတ်ပုံ",
    galleryTitle: "အမှတ်တရ ပုံရိပ်များ",
    galleryPrev: "ယခင်ပုံ",
    galleryNext: "နောက်ပုံ",
    galleryOpen: "ပုံကို ကြည့်ရန်",
    galleryClose: "ပုံကို ပိတ်ရန်",
    dressEyebrow: "ဝတ်စားဆင်ယင်မှု",
    dressTitle: "Dress Code",
    dressLead: "ရှန်ပိန်၊ ရွှေ၊ စလိတ်အပြာ နှင့် ဆေ့ဂျ် တို့၏ တိတ်ဆိတ်သော အရောင်များ။",
    dressChosen: "ရွေးချယ်ထားသည်",
    rsvpEyebrow: "အကြောင်းပြန်စာ",
    rsvpTitle: "တက်ရောက်ရန် အကြောင်းပြန်ပါ",
    rsvpLead: "မတ်လ ၂၁ ရက်နေ့တွင် အတူရှိမည်လား ပြောပြပါ။",
    fullName: "ဧည့်သည်အမည်အပြည့်အစုံ",
    phone: "ဖုန်း / LINE ID",
    phoneHint: "ဖုန်းနံပါတ် သို့မဟုတ် LINE ID",
    groom: "သတို့သားဘက်",
    bride: "သတို့သမီးဘက်",
    accept: "တက်ရောက်ပါမည်",
    decline: "မတက်ရောက်နိုင်ပါ",
    guestCount: "ဧည့်သည်ဦးရေ",
    diet: "အစားအသောက် / ဓာတ်မတည့်မှု",
    dietHint: "ဥပမာ ဝက်သားမစား၊ ဟလာလ်၊ သက်သက်လွတ်၊ မရှိ",
    wishes: "စုံတွဲအတွက် ဆုတောင်းစကား",
    send: "အကြောင်းပြန်မည်",
    thanks: "ရွှေသော့ဖြင့် အကြောင်းပြန်စာကို တံဆိပ်ခတ်ပြီးပါပြီ။",
    thanksLead: "မောင်ကိုကို နှင့် မချစ်ချစ် ဝမ်းသာကြပါလိမ့်မည်။",
    mute: "တေးကို ပိတ်ရန်",
    unmute: "တေးကို ဖွင့်ရန်",
  },
  ja: {
    kicker: "ご婚礼",
    couple: "KO KO & CHIT CHIT",
    dateLine: "2027年3月21日（日）",
    placeLine: "東京",
    units: ["日", "時間", "分", "秒"] as const,
    scroll: "招待状を開く",
    formalEyebrow: "ご挨拶",
    formalTitle: "ご婚礼のご案内",
    formal: FORMAL_JA,
    venueEyebrow: "当日",
    venueTitle: "日程と会場",
    schedule: `披露宴 17:30 • ${VENUE}`,
    beats: [
      { time: "17:30", title: "披露宴", detail: "お祝いの席へ" },
      { time: "会場", title: VENUE, detail: "南青山" },
      { time: "住所", title: "南青山4-9-26", detail: "港区・東京" },
    ],
    addressLabel: "住所",
    address: ADDRESS_JA,
    maps: "Google マップで開く",
    galleryEyebrow: "写真",
    galleryTitle: "ふたりの思い出",
    galleryPrev: "前の写真",
    galleryNext: "次の写真",
    galleryOpen: "写真を見る",
    galleryClose: "写真を閉じる",
    dressEyebrow: "服装",
    dressTitle: "ドレスコード",
    dressLead: "シャンパン、ゴールド、スレートブルー、セージの静かな配色で。",
    dressChosen: "選択中",
    rsvpEyebrow: "ご返事",
    rsvpTitle: "ご出欠のお願い",
    rsvpLead: "3月21日、ご一緒いただけますでしょうか。",
    fullName: "ご出席者名",
    phone: "電話 / LINE ID",
    phoneHint: "電話番号または LINE ID",
    groom: "新郎側",
    bride: "新婦側",
    accept: "ご出席",
    decline: "ご欠席",
    guestCount: "ご出席人数",
    diet: "食事のご要望 / アレルギー",
    dietHint: "例：豚肉なし、ハラル、ベジタリアン、なし",
    wishes: "お二人へのお祝いの言葉",
    send: "返事を送る",
    thanks: "金の鍵にてご返事を承りました。",
    thanksLead: "KO KO と CHIT CHIT が喜んでおります。",
    mute: "音楽を消す",
    unmute: "音楽を鳴らす",
  },
} as const;
