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
  secondary: LocalizedString;
  secondaryHref: string;
  image: string;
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
    secondary: loc(
      "Посмотреть все предложения",
      "Barcha takliflarni ko‘rish",
      "View all offers"
    ),
    secondaryHref: "/",
    image:
      "https://api-cs.trastpay.uz/api/v1/storage/a2e97f1feec5ff1026f224fa5d7c22c9e0119fa53718c89c49eea44439d66c01",
  };
}
