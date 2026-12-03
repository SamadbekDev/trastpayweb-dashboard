import type { CardDetails, CardProduct } from "./types";
import { fromPlain } from "./localized";

function heroTitle(product: CardProduct) {
  if (product.category === "fx") {
    return fromPlain(`Валютные карты ${product.title.ru || ""}`.trim());
  }
  if (product.title.ru.includes("VISA") || product.title.ru === "Visa") {
    return fromPlain("Валютные карты VISA");
  }
  return product.title;
}

/** Page content shown on /karty/[id] until the editor saves its own copy. */
export function createCardDetailsFromProduct(
  product: CardProduct
): CardDetails {
  return {
    heroTitle: heroTitle(product),
    heroSubtitle: fromPlain(
      "Выбирайте карту с кешбэком, бесплатным обслуживанием и процентами на остаток. Оформление онлайн за 5 минут."
    ),
    heroBullets: [
      fromPlain(
        "Повышенная ставка для клиентов, получающих зарплату или пенсию в Трастбанке"
      ),
      fromPlain("Специальные предложения по надбавкам"),
    ],
    heroPrimaryCta: fromPlain("Оформить карту"),
    heroPrimaryHref: "#",
    heroImage: product.image,
    highlights: [
      {
        id: "service",
        icon: "amount",
        value: fromPlain("Бесплатно"),
        label: fromPlain("Обслуживание"),
      },
      {
        id: "cashback",
        icon: "rate",
        value: fromPlain("до 3%"),
        label: fromPlain("Кэшбек"),
      },
      {
        id: "term",
        icon: "term",
        value: fromPlain("1 день"),
        label: fromPlain("Срок выпуск карты"),
      },
      {
        id: "fee",
        icon: "safe",
        value: fromPlain("Без комисси"),
        label: fromPlain("Оплата по всему Узбекистану"),
      },
    ],
    stepsTitle: fromPlain("Как открыть карту"),
    steps: [
      {
        id: "s1",
        number: "1",
        title: fromPlain("Оставьте заявку"),
        description: fromPlain(
          "Оставьте заявку. Заполните данные для оформления карты"
        ),
        linkText: fromPlain("Выбрать отделение"),
        href: "#offices",
      },
      {
        id: "s2",
        number: "2",
        title: fromPlain("Получите SMS о готовности"),
        description: fromPlain(
          "Пришлем сообщение, как только ваша карта будет готова"
        ),
        linkText: fromPlain("Выбрать вклад"),
        href: "/vklady",
      },
      {
        id: "s3",
        number: "3",
        title: fromPlain("Получите карту"),
        description: fromPlain("Заберите готовую карту с отделения"),
        linkText: fromPlain("Скачать приложение"),
        href: "#",
      },
    ],
    faqTitle: fromPlain("Частые вопросы"),
    faq: [
      {
        id: "q1",
        question: fromPlain("Как можно открыть карту?"),
        answer: fromPlain(
          "Оформите заявку онлайн или обратитесь в любое отделение банка с паспортом."
        ),
      },
      {
        id: "q2",
        question: fromPlain("Сколько стоит обслуживание карты?"),
        answer: fromPlain(
          "Для выбранных продуктов обслуживание бесплатное. Актуальные условия смотрите в тарифах."
        ),
      },
      {
        id: "q3",
        question: fromPlain("Есть ли кэшбэк?"),
        answer: fromPlain(
          "Да, по карте доступен кэшбэк до 3% в зависимости от категории покупок."
        ),
      },
    ],
  };
}
