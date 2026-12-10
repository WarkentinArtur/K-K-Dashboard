import type { ModulDef } from "@kk/ui";
import { modul as auftraege } from "@kk/modul-auftraege";
import { modul as disposition } from "@kk/modul-disposition";
import { modul as pruefung } from "@kk/modul-pruefung-abrechnung";
import { modul as personal } from "@kk/modul-personal";
import { modul as stammdaten } from "@kk/modul-stammdaten";
import { modul as lager } from "@kk/modul-lager";
import { modul as fuhrpark } from "@kk/modul-fuhrpark";
import { modul as controlling } from "@kk/modul-controlling";
import { modul as arbeitsschutz } from "@kk/modul-arbeitsschutz";
import { modul as vzp } from "@kk/modul-verkehrszeichenplanung";

/** Alle installierten Module. Sichtbar ist ein Modul nur, wenn sein Paket für die Firma freigeschaltet ist. */
export const MODULE: ModulDef[] = [auftraege, disposition, pruefung, personal, stammdaten, lager, fuhrpark, controlling, arbeitsschutz, vzp];
