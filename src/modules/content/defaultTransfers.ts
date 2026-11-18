import type { LocalizedString } from "./types";

const loc = (ru: string, uz = "", en = ""): LocalizedString => ({
  ru,
  uz: uz || ru,
  en: en || ru,
});

export type TransferSystemFilter = "all" | "cis" | "world";

export type TransferSystemItem = {
  id: string;
  name: string;
  initials: string;
  logoBg: string;
  logoColor: string;
  tag: LocalizedString;
  tagTone: "muted" | "blue";
  filter: TransferSystemFilter[];
  speed: LocalizedString;
  currency: LocalizedString;
  geography: LocalizedString;
  commission: LocalizedString;
  href: string;
};

export type TransfersContent = {
  hero: {
    title: LocalizedString;
    subtitle: LocalizedString;
    cta: LocalizedString;
    ctaHref: string;
    visualImage: string;
  };
  conditions: {
    title: LocalizedString;
    facts: Array<{
      id: string;
      value: LocalizedString;
      label: LocalizedString;
    }>;
  };
  benefits: {
    title: LocalizedString;
    items: Array<{
      id: string;
      title: LocalizedString;
      text: LocalizedString;
    }>;
  };
  note: LocalizedString;
  howToSend: {
    title: LocalizedString;
    subtitle: LocalizedString;
    cta: LocalizedString;
    ctaHref: string;
    image: string;
    steps: Array<{
      id: string;
      number: string;
      title: LocalizedString;
      text: LocalizedString;
      link: LocalizedString;
      href: string;
    }>;
  };
  systemsBgImage: string;
  systemsTitle: LocalizedString;
  systemsSubtitle: LocalizedString;
  systems: TransferSystemItem[];
  tariffs: {
    title: LocalizedString;
    subtitle: LocalizedString;
    cardTitle: LocalizedString;
    cardSubtitle: LocalizedString;
    columns: LocalizedString[];
    rows: Array<{ id: string; cells: string[] }>;
    footnote: LocalizedString;
  };
  faq: {
    title: LocalizedString;
    more: LocalizedString;
    items: Array<{
      id: string;
      q: LocalizedString;
      a: LocalizedString;
    }>;
  };
  appBanner: {
    title: LocalizedString;
    text: LocalizedString;
    primary: LocalizedString;
    primaryHref: string;
    secondary: LocalizedString;
    secondaryHref: string;
  };
};

export function createDefaultTransfers(): TransfersContent {
  return {
    hero: {
      title: loc(
        "МЕЖДУНАРОДНЫЕ ПЕРЕВОДЫ",
        "XALQARO PUL O‘TKAZMALARI",
        "INTERNATIONAL TRANSFERS"
      ),
      subtitle: loc(
        "Отправляйте деньги близким в Россию, страны СНГ и ещё 200+ стран мира. Зачисление за 1–2 минуты, в любом из 51 пункта переводов банка.",
        "Yaqinlaringizga Rossiya, MDH va dunyoning 200+ mamlakatiga pul yuboring.",
        "Send money to loved ones in Russia, CIS and 200+ countries worldwide."
      ),
      cta: loc("Найти пункт переводов", "Shoxobchani topish", "Find a point"),
      ctaHref: "/filialy",
      visualImage:
        "http://localhost:4000/api/media/0349561d6ba54a0b80eb5a3492401fb1",
    },
    conditions: {
      title: loc("Условия переводов", "O‘tkazma shartlari", "Transfer conditions"),
      facts: [
        {
          id: "fact-systems",
          value: loc("6 систем", "6 tizim", "6 systems"),
          label: loc(
            "Western Union, MoneyGram и другие",
            "Western Union, MoneyGram va boshqalar",
            "Western Union, MoneyGram and others"
          ),
        },
        {
          id: "fact-speed",
          value: loc("1–2 минуты", "1–2 daqiqa", "1–2 minutes"),
          label: loc(
            "Скорость зачисления перевода",
            "O‘tkazma tushish tezligi",
            "Transfer crediting speed"
          ),
        },
        {
          id: "fact-geo",
          value: loc("200+ стран", "200+ mamlakat", "200+ countries"),
          label: loc("География переводов", "Geografiya", "Geography"),
        },
        {
          id: "fact-fee",
          value: loc("от 0%", "0% dan", "from 0%"),
          label: loc(
            "Комиссия — зависит от системы и страны",
            "Komissiya — tizim va mamlakatga bog‘liq",
            "Fee — depends on system and country"
          ),
        },
      ],
    },
    benefits: {
      title: loc("Преимущества", "Afzalliklari", "Benefits"),
      items: [
        {
          id: "benefit-fast",
          title: loc("Быстро", "Tez", "Fast"),
          text: loc(
            "Деньги доступны получателю через 1–2 минуты",
            "Pul 1–2 daqiqada yetib boradi",
            "Money is available in 1–2 minutes"
          ),
        },
        {
          id: "benefit-anon",
          title: loc("Анонимные переводы", "Qulay o‘tkazmalar", "Convenient"),
          text: loc(
            "Получатель сам выбирает пункт выплаты",
            "Oluvchi shoxobchani o‘zi tanlaydi",
            "Recipient chooses the payout point"
          ),
        },
        {
          id: "benefit-track",
          title: loc("Отслеживание онлайн", "Onlayn kuzatuv", "Online tracking"),
          text: loc(
            "Статус перевода — на сайте системы или по SMS",
            "Holat — tizim saytida yoki SMS orqali",
            "Status on website or via SMS"
          ),
        },
      ],
    },
    note: loc(
      "Комиссию оплачивает отправитель. Выплата производится наличными и только указанному получателю.",
      "Komissiyani jo‘natuvchi to‘laydi. To‘lov naqd pulda amalga oshiriladi.",
      "The fee is paid by the sender. Payout is made in cash only."
    ),
    howToSend: {
      title: loc("Как отправить перевод", "Qanday yuborish", "How to send"),
      subtitle: loc(
        "В любом из 51 пункта денежных переводов банка",
        "Bankning 51 ta shoxobchasidan birida",
        "At any of the bank’s 51 transfer points"
      ),
      cta: loc("Найти пункт переводов", "Shoxobchani topish", "Find a point"),
      ctaHref: "/filialy",
      image:
        "http://localhost:4000/api/media/3615438750bd4789ac9d713108f3f0a2",
      steps: [],
    },
    systemsBgImage:
      "http://localhost:4000/api/media/83b1199d443a43efb51d7a09fbb65a42",
    systemsTitle: loc("Системы переводов", "O‘tkazma tizimlari", "Transfer systems"),
    systemsSubtitle: loc(
      "Выберите систему по стране получателя, скорости и комиссии",
      "Oluvchi mamlakati, tezlik va komissiya bo‘yicha tanlang",
      "Choose a system by country, speed and fee"
    ),
    systems: [],
    tariffs: {
      title: loc("Тарифы систем переводов", "Tariflar", "Transfer tariffs"),
      subtitle: loc(
        "Комиссия зависит от суммы и страны получателя и оплачивается отправителем.",
        "Komissiya summa va mamlakatga bog‘liq.",
        "Fee depends on amount and country."
      ),
      cardTitle: loc("Комиссия за отправку", "Yuborish komissiyasi", "Sending fee"),
      cardSubtitle: loc(
        "В процентах от суммы перевода · зависит от суммы",
        "O‘tkazma summasidan foizda",
        "As a percentage of transfer amount"
      ),
      columns: [
        loc("Система", "Tizim", "System"),
        loc("Россия и СНГ", "Rossiya va MDH", "Russia & CIS"),
        loc("Другие страны", "Boshqa mamlakatlar", "Other countries"),
        loc("Китай", "Xitoy", "China"),
      ],
      rows: [],
      footnote: loc(
        "Тарифы уточняйте в отделении банка.",
        "Tariflarni bank filialida aniqlashtiring.",
        "Check tariffs at a bank branch."
      ),
    },
    faq: {
      title: loc("Частые вопросы", "Ko‘p beriladigan savollar", "FAQ"),
      more: loc("Все вопросы", "Barcha savollar", "All questions"),
      items: [],
    },
    appBanner: {
      title: loc(
        "Мобильное приложение на ваш смартфон",
        "Mobil ilova",
        "Mobile app for your smartphone"
      ),
      text: loc(
        "Переводы, открытие счетов и вкладов, инвестиции и много другое - в вашем смартфоне",
        "O‘tkazmalar, hisob va omonatlar — smartfoningizda",
        "Transfers, accounts and deposits in your smartphone"
      ),
      primary: loc("Скачать приложение", "Yuklab olish", "Download app"),
      primaryHref: "#",
      secondary: loc(
        "Посмотреть все предложения",
        "Barcha takliflar",
        "View all offers"
      ),
      secondaryHref: "/",
    },
  };
}
