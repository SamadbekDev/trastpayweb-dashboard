import type { CardVirtualOnline } from "./types";

const t = (ru: string, uz: string, en: string) => ({ ru, uz, en });
const noLink = () => t("", "", "");

/** What the site shows in «Виртуальная карта онлайн» until it is edited (same as the API default). */
export function createDefaultVirtualOnline(): CardVirtualOnline {
  return {
    title: t(
      "Вы можете оформить виртуальную карту онлайн",
      "Virtual kartani onlayn rasmiylashtirishingiz mumkin",
      "You can get a virtual card online",
    ),
    subtitle: t(
      "Для открытия карты нужно скачать приложение",
      "Kartani ochish uchun ilovani yuklab olish kerak",
      "To open a card, download the mobile app",
    ),
    stepsTitle: t("Как открыть карту", "Kartani qanday ochish mumkin", "How to open a card"),
    steps: [
      {
        id: "v1",
        number: "1",
        title: t("Скачать приложение", "Ilovani yuklab olish", "Download the app"),
        description: t(
          "Вам необходимо скачать мобильное приложение банка",
          "Bank mobil ilovasini yuklab olishingiz kerak",
          "You need to download the bank’s mobile app",
        ),
        linkText: noLink(),
        href: "",
      },
      {
        id: "v2",
        number: "2",
        title: t("Пройти идентификацию", "Identifikatsiyadan o‘tish", "Complete identification"),
        description: t(
          "Дальше вам необходимо пройти идентификацию в мобильном приложении.",
          "Keyin mobil ilovada identifikatsiyadan o‘tishingiz kerak.",
          "Next, complete identification in the mobile app.",
        ),
        linkText: noLink(),
        href: "",
      },
      {
        id: "v3",
        number: "3",
        title: t("Получите карту", "Kartani oling", "Get the card"),
        description: t(
          "Переводите деньги близким и оплачивайте покупки в приложении банка",
          "Yaqinlaringizga pul o‘tkazing va bank ilovasida xaridlar uchun to‘lang",
          "Transfer money to loved ones and pay for purchases in the bank app",
        ),
        linkText: noLink(),
        href: "",
      },
    ],
    ctaText: t("Открыть карту", "Kartani ochish", "Open card"),
    ctaHref: "/servisy#trastpay",
  };
}
