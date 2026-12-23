// The company's words shared by its pane and its overview: a station by the setting's own name, and why a job can't run.
import type { TFunction } from "i18next";
import { COMPANY_STATIONS, type CompanyStation } from "@marinara-engine/shared";
import type { CompanyView } from "../../hooks/use-game-company";

export const stationWords = (t: TFunction, view: Pick<CompanyView, "stations">, station: CompanyStation) =>
  view.stations.find((offer) => offer.kind === station)?.words ?? t(`game.company.station.${station}`);

export function companyReasonWords(
  t: TFunction,
  view: Pick<CompanyView, "stations">,
  reason: string | undefined,
  /** The setting's tools that would do, for a reason of needs-tool. */
  tools?: readonly string[],
) {
  if (reason === "needs-tool" && tools?.length)
    return t("game.company.reason.needs_tool_named", { tools: tools.join(", ") });
  const station = COMPANY_STATIONS.find((kind) => reason === `needs-${kind}`);
  return station
    ? t("game.company.reason.needs_station", { station: stationWords(t, view, station) })
    : t(`game.company.reason.${(reason ?? "unknown").replaceAll("-", "_")}`);
}
