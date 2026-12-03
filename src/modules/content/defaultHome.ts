import type { CalcModeId, CalculatorMode, Requisites } from "./types";
import { emptyL } from "./localized";

/** Same defaults as dashboard-api `data/default-home.ts` (used for a new / empty content). */
export function createDefaultCalcModes(): Record<CalcModeId, CalculatorMode> {
  const loan = { salaryDiscount: 2, pensionerDiscount: 1 };
  return {
    deposit: {
      enabled: true,
      baseRate: 18.8,
      amountMin: 1_000_000,
      amountMax: 5_000_000_000,
      amountDefault: 100_000_000,
      termMinMonths: 3,
      termMaxMonths: 24,
      termDefaultMonths: 3,
      topUpBonus: 0.2,
      partialPenalty: 0.3,
    },
    credit: {
      enabled: true,
      baseRate: 22,
      amountMin: 1_000_000,
      amountMax: 50_000_000,
      amountDefault: 5_000_000,
      termMinMonths: 6,
      termMaxMonths: 60,
      termDefaultMonths: 60,
      ...loan,
    },
    auto: {
      enabled: true,
      baseRate: 24,
      amountMin: 10_000_000,
      amountMax: 1_000_000_000,
      amountDefault: 150_000_000,
      termMinMonths: 12,
      termMaxMonths: 60,
      termDefaultMonths: 36,
      ...loan,
    },
    mortgage: {
      enabled: true,
      baseRate: 18,
      amountMin: 50_000_000,
      amountMax: 5_000_000_000,
      amountDefault: 300_000_000,
      termMinMonths: 12,
      termMaxMonths: 240,
      termDefaultMonths: 120,
      ...loan,
    },
  };
}

export function createEmptyRequisites(): Requisites {
  return {
    callCenter: "",
    helpline: "",
    fax: "",
    email: "",
    address: emptyL(),
    workHours: emptyL(),
    mfo: "",
    inn: "",
    oked: "",
    swift: "",
  };
}
