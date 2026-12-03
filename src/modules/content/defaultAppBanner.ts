import type { LocalizedString } from "./types";

const loc = (ru: string, uz = "", en = ""): LocalizedString => ({
  ru,
  uz: uz || ru,
  en: en || ru,
});

export type AppBannerContent = {
  title: LocalizedString;
  text: LocalizedString;
  primary: LocalizedString;
  primaryHref: string;
  /** Caption above the title («— TRASTPAY»). */
  eyebrow: LocalizedString;
  /** Store buttons next to the main button. */
  stores: AppBannerStore[];
  /** Caption next to the QR code. */
  qrText: LocalizedString;
  /** The two Trastpay phones on the right of the banner. */
  phonesImage: string;
};

export type AppBannerStore = {
  id: string;
  platform: "android" | "ios";
  label: LocalizedString;
  url: string;
};

export function createDefaultAppBanner(): AppBannerContent {
  return {
    title: loc(
      "Мобильное приложение на ваш смартфон",
      "Smartfoningiz uchun mobil ilova",
      "Mobile app for your smartphone"
    ),
    text: loc(
      "Переводы, открытие счетов и вкладов, инвестиции и многое другое — в вашем смартфоне",
      "O‘tkazmalar, hisob va omonatlar ochish, investitsiyalar va boshqa ko‘plab imkoniyatlar — smartfoningizda",
      "Transfers, opening accounts and deposits, investments and much more — in your smartphone"
    ),
    primary: loc("Скачать приложение", "Ilovani yuklab olish", "Download app"),
    primaryHref: "#",
    eyebrow: loc("Trastpay", "Trastpay", "Trastpay"),
    stores: [
      {
        id: "android",
        platform: "android",
        label: loc("Для Android", "Android uchun", "For Android"),
        url: "https://play.google.com/store/search?q=trastpay&c=apps&hl=ru",
      },
      {
        id: "ios",
        platform: "ios",
        label: loc("Для iOS", "iOS uchun", "For iOS"),
        url: "https://apps.apple.com/ru/app/trastpay/id6443658536",
      },
    ],
    qrText: loc(
      "Наведите камеру телефона, чтобы скачать",
      "Yuklab olish uchun telefon kamerasini qarating",
      "Point your phone camera to download"
    ),
    phonesImage: "/images/offers/trastpay.webp",
  };
}
