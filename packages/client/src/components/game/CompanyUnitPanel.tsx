// The company as a unit of the group the player serves: named, staffed by it, and sent on its orders.
import { useState } from "react";
import { GAME_COMPANY_NAME_MAX, companyAway, gameReserveHere } from "@marinara-engine/shared";
import { useCompanyMuster, useGameCompany, type CompanyService, type CompanyView } from "../../hooks/use-game-company";
import { useSettingWords } from "../../hooks/use-setting-words";
import { useChat } from "../../hooks/use-chats";
import { ApiError } from "../../lib/api-client";

const reasonOf = (error: unknown) =>
  error ? (((error as ApiError).payload as { reason?: string } | undefined)?.reason ?? "unknown") : undefined;

export function CompanyUnitPanel({
  chatId,
  service,
  view,
  taken,
}: {
  chatId: string;
  service: CompanyService;
  view: CompanyView;
  /** The company is already another group's unit. */
  taken: boolean;
}) {
  const { t } = useSettingWords();
  const { change } = useGameCompany(chatId);
  const { data: chat } = useChat(chatId);
  const muster = useCompanyMuster(chatId);
  const [draft, setDraft] = useState<string | null>(null);
  const [picked, setPicked] = useState<string[] | null>(null);
  if (!service.unit && (taken || !service.command)) return null;

  const name = (value: string) =>
    change.mutate({ action: "unit", group: service.group, name: value }, { onSuccess: () => setDraft(null) });
  const party = (chat?.metadata as Record<string, unknown> | undefined)?.gamePartyCharacterIds;
  const people = (Array.isArray(party) ? party.length : 0) + view.reserves.length;
  const orders = service.unit ? view.company.unit?.orders : undefined;
  const ready = view.reserves.filter(
    (each) =>
      !companyAway(view.company, each.id) &&
      !view.company.members[each.id]?.captive &&
      gameReserveHere(each, view.placeId),
  );
  const wanted = service.state !== "quiet" && service.state !== "busy";
  const reason = reasonOf(change.error) ?? reasonOf(muster.error);
  return (
    <div data-component="CompanyUnit" className="flex flex-col gap-2 border-l-2 border-current/20 pl-3 text-sm">
      {service.unit ? (
        <p>
          {[
            t("game.service.unit.is", { name: service.unit }),
            service.command ? t("game.service.unit.people", { people, count: service.command }) : null,
          ]
            .filter(Boolean)
            .join(" · ")}
        </p>
      ) : (
        <p>{t("game.service.unit.may", { count: service.command })}</p>
      )}
      {orders ? (
        <p>
          {t("game.service.unit.out", {
            names: view.reserves
              .filter((each) => orders.members.includes(each.id))
              .map((each) => each.name)
              .join(", "),
            day: orders.until,
          })}
        </p>
      ) : null}
      {draft !== null ? (
        <form
          className="flex flex-wrap items-end gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            if (draft.trim()) name(draft);
          }}
        >
          <label className="flex min-w-0 flex-1 basis-48 flex-col gap-1">
            {t("game.service.unit.name")}
            <input
              autoFocus
              value={draft}
              maxLength={GAME_COMPANY_NAME_MAX}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key !== "Escape") return;
                // only the naming is given up, not the page
                event.stopPropagation();
                setDraft(null);
              }}
              className="min-h-11 w-full rounded border border-current bg-transparent px-2 py-1"
            />
          </label>
          <button type="submit" className="gm-button is-primary" disabled={change.isPending || !draft.trim()}>
            {t(service.unit ? "game.overview.nameSave" : "game.service.unit.swear")}
          </button>
          {service.unit ? (
            <button type="button" className="gm-button" disabled={change.isPending} onClick={() => name("")}>
              {t("game.service.unit.dissolve")}
            </button>
          ) : null}
          <button type="button" className="gm-button" onClick={() => setDraft(null)}>
            {t("game.overview.nameCancel")}
          </button>
        </form>
      ) : picked ? (
        <fieldset className="flex flex-col gap-1">
          <legend>{t("game.service.unit.who")}</legend>
          {ready.map((each) => (
            <label key={each.id} className="flex min-h-9 items-center gap-2">
              <input
                type="checkbox"
                checked={picked.includes(each.id)}
                onChange={() =>
                  setPicked(
                    picked.includes(each.id) ? picked.filter((id) => id !== each.id) : [...picked, each.id].slice(-8),
                  )
                }
              />
              {each.name}
            </label>
          ))}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="gm-button is-primary"
              disabled={!picked.length || change.isPending}
              onClick={() =>
                change.mutate({ action: "send-orders", members: picked }, { onSuccess: () => setPicked(null) })
              }
            >
              {t("game.service.unit.send")}
            </button>
            <button type="button" className="gm-button" onClick={() => setPicked(null)}>
              {t("game.overview.nameCancel")}
            </button>
          </div>
        </fieldset>
      ) : (
        <div className="flex flex-wrap gap-2">
          <button type="button" className="gm-button" onClick={() => setDraft(service.unit ?? "")}>
            {t(service.unit ? "game.service.unit.rename" : "game.service.unit.make")}
          </button>
          {service.unit ? (
            <button
              type="button"
              className="gm-button"
              disabled={muster.isPending || people >= service.command}
              onClick={() => muster.mutate()}
            >
              {t("game.service.unit.muster")}
            </button>
          ) : null}
          {service.unit && wanted && !orders && ready.length ? (
            <button type="button" className="gm-button" onClick={() => setPicked([])}>
              {t("game.service.unit.orders")}
            </button>
          ) : null}
        </div>
      )}
      {muster.data ? <p role="status">{t("game.service.unit.sent", { name: muster.data.sent })}</p> : null}
      {reason ? (
        <p role="alert">
          {t(`game.company.reason.${reason.replaceAll("-", "_")}`, { defaultValue: t("game.company.failed") })}
        </p>
      ) : null}
    </div>
  );
}
