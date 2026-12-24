// «Alemán para vivir en Alemania», vocabulario para hispanohablantes y alemán coloquial:
// unidades nuevas (B1 y B2) con su lectura, práctica, escucha larga, vocabulario temático y producción libre.
// Cada archivo parcial exporta los mismos seis grupos; acá se juntan.

import type { Unit, Lesson } from "../curriculum.ts";
import type { FreePrompt } from "./free-prompts.ts";

export type Pack = {
  units: Unit[];
  readings: Record<string, Lesson>;
  practice: Record<string, Lesson>;
  long: Record<string, Lesson>;
  thematic: Record<string, Lesson>;
  free: Record<string, FreePrompt>;
};

import { PACK_LEBEN_1 } from "./leben-1.ts";
import { PACK_LEBEN_2 } from "./leben-2.ts";
import { PACK_LEBEN_3 } from "./leben-3.ts";
import { PACK_LEBEN_4 } from "./leben-4.ts";
import { PACK_LEBEN_5 } from "./leben-5.ts";
import { PACK_LEBEN_6 } from "./leben-6.ts";
import { PACK_LEBEN_7 } from "./leben-7.ts";
import { PACK_LEBEN_8 } from "./leben-8.ts";
import { PACK_LEBEN_9 } from "./leben-9.ts";
import { PACK_LEBEN_10 } from "./leben-10.ts";
import { PACK_LEBEN_11 } from "./leben-11.ts";
import { PACK_LEBEN_12 } from "./leben-12.ts";
import { PACK_LEBEN_13 } from "./leben-13.ts";
import { PACK_LEBEN_14 } from "./leben-14.ts";
import { PACK_LEBEN_15 } from "./leben-15.ts";
import { PACK_LEBEN_16 } from "./leben-16.ts";
import { PACK_LEBEN_17 } from "./leben-17.ts";
import { PACK_LEBEN_18 } from "./leben-18.ts";
import { PACK_LEBEN_19 } from "./leben-19.ts";
import { PACK_LEBEN_20 } from "./leben-20.ts";
import { PACK_LEBEN_21 } from "./leben-21.ts";
import { PACK_LEBEN_22 } from "./leben-22.ts";
import { PACK_LEBEN_23 } from "./leben-23.ts";
import { PACK_LEBEN_24 } from "./leben-24.ts";
import { PACK_LEBEN_25 } from "./leben-25.ts";
import { PACK_LEBEN_26 } from "./leben-26.ts";
import { PACK_LEBEN_27 } from "./leben-27.ts";
import { PACK_LEBEN_28 } from "./leben-28.ts";
import { PACK_LEBEN_29 } from "./leben-29.ts";
import { PACK_LEBEN_30 } from "./leben-30.ts";
import { PACK_LEBEN_31 } from "./leben-31.ts";
import { PACK_LEBEN_32 } from "./leben-32.ts";
import { PACK_LEBEN_33 } from "./leben-33.ts";
import { PACK_LEBEN_34 } from "./leben-34.ts";
import { PACK_LEBEN_35 } from "./leben-35.ts";
import { PACK_LEBEN_36 } from "./leben-36.ts";
import { PACK_LEBEN_37 } from "./leben-37.ts";
import { PACK_LEBEN_38 } from "./leben-38.ts";
import { PACK_LEBEN_39 } from "./leben-39.ts";
import { PACK_LEBEN_40 } from "./leben-40.ts";
import { PACK_LEBEN_41 } from "./leben-41.ts";
import { PACK_LEBEN_42 } from "./leben-42.ts";
import { PACK_LEBEN_43 } from "./leben-43.ts";
import { PACK_LEBEN_44 } from "./leben-44.ts";
import { PACK_LEBEN_45 } from "./leben-45.ts";
import { PACK_LEBEN_46 } from "./leben-46.ts";
import { PACK_LEBEN_47 } from "./leben-47.ts";
import { PACK_LEBEN_48 } from "./leben-48.ts";
import { PACK_LEBEN_49 } from "./leben-49.ts";
import { PACK_LEBEN_50 } from "./leben-50.ts";
import { PACK_LEBEN_51 } from "./leben-51.ts";
import { PACK_LEBEN_52 } from "./leben-52.ts";
import { PACK_LEBEN_53 } from "./leben-53.ts";
import { PACK_LEBEN_54 } from "./leben-54.ts";
import { PACK_LEBEN_55 } from "./leben-55.ts";
import { PACK_LEBEN_56 } from "./leben-56.ts";
import { PACK_LEBEN_57 } from "./leben-57.ts";
import { PACK_LEBEN_58 } from "./leben-58.ts";
import { PACK_LEBEN_59 } from "./leben-59.ts";
import { PACK_LEBEN_60 } from "./leben-60.ts";
import { PACK_LEBEN_61 } from "./leben-61.ts";
import { PACK_LEBEN_62 } from "./leben-62.ts";
import { PACK_LEBEN_63 } from "./leben-63.ts";
import { PACK_LEBEN_64 } from "./leben-64.ts";
import { PACK_LEBEN_65 } from "./leben-65.ts";
import { PACK_LEBEN_66 } from "./leben-66.ts";
import { PACK_LEBEN_67 } from "./leben-67.ts";
import { PACK_LEBEN_68 } from "./leben-68.ts";
import { PACK_LEBEN_69 } from "./leben-69.ts";
import { PACK_LEBEN_70 } from "./leben-70.ts";
import { PACK_LEBEN_71 } from "./leben-71.ts";
import { PACK_LEBEN_72 } from "./leben-72.ts";
import { PACK_LEBEN_73 } from "./leben-73.ts";
import { PACK_LEBEN_74 } from "./leben-74.ts";
import { PACK_LEBEN_75 } from "./leben-75.ts";
import { PACK_LEBEN_76 } from "./leben-76.ts";
import { PACK_LEBEN_77 } from "./leben-77.ts";
import { PACK_LEBEN_78 } from "./leben-78.ts";

const PACKS: Pack[] = [PACK_LEBEN_1, PACK_LEBEN_2, PACK_LEBEN_3, PACK_LEBEN_4, PACK_LEBEN_5, PACK_LEBEN_6, PACK_LEBEN_7, PACK_LEBEN_8, PACK_LEBEN_9, PACK_LEBEN_10, PACK_LEBEN_11, PACK_LEBEN_12, PACK_LEBEN_13, PACK_LEBEN_14, PACK_LEBEN_15, PACK_LEBEN_16, PACK_LEBEN_17, PACK_LEBEN_18, PACK_LEBEN_19, PACK_LEBEN_20, PACK_LEBEN_21, PACK_LEBEN_22, PACK_LEBEN_23, PACK_LEBEN_24, PACK_LEBEN_25, PACK_LEBEN_26, PACK_LEBEN_27, PACK_LEBEN_28, PACK_LEBEN_29, PACK_LEBEN_30, PACK_LEBEN_31, PACK_LEBEN_32, PACK_LEBEN_33, PACK_LEBEN_34, PACK_LEBEN_35, PACK_LEBEN_36, PACK_LEBEN_37, PACK_LEBEN_38, PACK_LEBEN_39, PACK_LEBEN_40, PACK_LEBEN_41, PACK_LEBEN_42, PACK_LEBEN_43, PACK_LEBEN_44, PACK_LEBEN_45, PACK_LEBEN_46, PACK_LEBEN_47, PACK_LEBEN_48, PACK_LEBEN_49, PACK_LEBEN_50, PACK_LEBEN_51, PACK_LEBEN_52, PACK_LEBEN_53, PACK_LEBEN_54, PACK_LEBEN_55, PACK_LEBEN_56, PACK_LEBEN_57, PACK_LEBEN_58, PACK_LEBEN_59, PACK_LEBEN_60, PACK_LEBEN_61, PACK_LEBEN_62, PACK_LEBEN_63, PACK_LEBEN_64, PACK_LEBEN_65, PACK_LEBEN_66, PACK_LEBEN_67, PACK_LEBEN_68, PACK_LEBEN_69, PACK_LEBEN_70, PACK_LEBEN_71, PACK_LEBEN_72, PACK_LEBEN_73, PACK_LEBEN_74, PACK_LEBEN_75, PACK_LEBEN_76, PACK_LEBEN_77, PACK_LEBEN_78];

const merge = <T>(k: (p: Pack) => Record<string, T>): Record<string, T> => Object.assign({}, ...PACKS.map(k));

export const UNITS_LEBEN_A1: Unit[] = PACKS.flatMap((p) => p.units).filter((u) => u.level === "A1");
export const UNITS_LEBEN_A2: Unit[] = PACKS.flatMap((p) => p.units).filter((u) => u.level === "A2");
export const UNITS_LEBEN_B1: Unit[] = PACKS.flatMap((p) => p.units).filter((u) => u.level === "B1");
export const UNITS_LEBEN_B2: Unit[] = PACKS.flatMap((p) => p.units).filter((u) => u.level === "B2");
export const UNITS_LEBEN_C1: Unit[] = PACKS.flatMap((p) => p.units).filter((u) => u.level === "C1");
export const READINGS_LEBEN = merge((p) => p.readings);
export const PRACTICE_LEBEN = merge((p) => p.practice);
export const LONG_LEBEN = merge((p) => p.long);
export const THEMATIC_LEBEN = merge((p) => p.thematic);
export const FREE_PROMPTS_LEBEN = merge((p) => p.free);
