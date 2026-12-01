import type { YeastarProductData } from "../Index";
import { fourGLteModule } from "./4g-lte-module";
import { b2Module } from "./b2-module";
import { d30Module } from "./d30-module";
import { ex08ExpansionBoard } from "./ex08-expansion-board";
import { ex30ExpansionBoard } from "./ex30-expansion-board";
import { o2Module } from "./o2-module";
import { p550 } from "./p550";
import { p560 } from "./p560";
import { p570 } from "./p570";
import { s2Module } from "./s2-module";
import { s20 } from "./s20";
import { soModule } from "./so-module";
import { s412 } from "./s412";
import { s50 } from "./s50";

// Every Yeastar product page, keyed by its URL slug. Add new products here.
export const yeastarProducts: Record<string, YeastarProductData> = {
  [fourGLteModule.slug]: fourGLteModule,
  [b2Module.slug]: b2Module,
  [d30Module.slug]: d30Module,
  [ex08ExpansionBoard.slug]: ex08ExpansionBoard,
  [ex30ExpansionBoard.slug]: ex30ExpansionBoard,
  [o2Module.slug]: o2Module,
  [p550.slug]: p550,
  [p560.slug]: p560,
  [p570.slug]: p570,
  [s2Module.slug]: s2Module,
  [s20.slug]: s20,
  [soModule.slug]: soModule,
  [s412.slug]: s412,
  [s50.slug]: s50,
};
