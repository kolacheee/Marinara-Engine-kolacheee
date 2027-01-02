// The company's words shared by its pane and its overview: a station by the setting's own name, and why a job can't run.
import type { TFunction } from "i18next";
import {
  COMPANY_STATIONS,
  companyBuildingsHere,
  companyMenuStation,
  type CompanyJob,
  type CompanyStation,
} from "@marinara-engine/shared";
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

/** What a member can be told to gather, with what they were told before though the tool for it is gone. */
export const companyGatherChoices = (view: Pick<CompanyView, "gather">, memberId: string, picked?: string) => [
  ...new Set([...(view.gather?.[memberId]?.items ?? []), ...(picked ? [picked] : [])]),
];

/** What a crafter posted at a place can make there, the job Craft starts as (the first of them), and why there is
 *  none. The pane and the overview both read this, so they name the same thing (Sonnet company playtest, 2026-12-23:
 *  one said a still was missing, the other a workbench). */
export function companyCraftHere(view: Pick<CompanyView, "company" | "recipes">, placeId: string | undefined) {
  const buildings = placeId ? companyBuildingsHere(view.company, placeId) : [];
  const stations = buildings.flatMap((each) => each.stations);
  const recipes = view.recipes.filter((each) => stations.includes(each.station));
  // a business's stove (or still, forge...) defaults to cooking from the menu
  const menu = companyMenuStation(view.company.buildings, placeId) as CompanyStation | undefined;
  const first: CompanyJob | undefined = menu
    ? { kind: "craft", station: menu }
    : recipes[0]
      ? { kind: "craft", station: recipes[0].station, recipe: recipes[0].id }
      : undefined;
  const reason = first
    ? undefined
    : !placeId
      ? "needs-place"
      : buildings.length
        ? "needs-any-station"
        : "needs-building";
  return { recipes, first, reason, menu };
}
