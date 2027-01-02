import { useMemo, type ReactNode } from "react";
import { Map as MapIcon } from "lucide-react";
import {
  WORLD_WEATHER_BLOCK,
  worldPlaceReach,
  worldSites,
  worldTrip,
  worldWeatherBlocks,
  type GameWorld,
  type WeatherType,
  type WorldTravelMeans,
} from "@marinara-engine/shared";
import { useOverworld } from "../../../hooks/use-game";
import { useChat } from "../../../hooks/use-chats";
import { useSettingWords } from "../../../hooks/use-setting-words";
import { useGameMenuStore } from "../../../stores/game-menu.store";

/** Weather not worth a warning on a trip. */
const FAIR = new Set<WeatherType>(["clear", "cloudy", "overcast", "wind"]);

/** Where everything is: the world's places by how far they are, each shown on the region map, beside the story's map. */
export function MapPage({
  chatId,
  turnKey,
  world,
  storyMap,
  onShowRegion,
}: {
  chatId: string;
  turnKey: string | null;
  world: GameWorld | null;
  storyMap: ReactNode;
  /** Brings the 3D region map to the front. */
  onShowRegion?: () => void;
}) {
  const { t } = useSettingWords();
  const { data: overworld } = useOverworld(chatId, turnKey, !!world);
  const here = overworld?.here ?? null;
  const at = overworld?.at;
  const { data: chat } = useChat(chatId);
  const clock = (chat?.metadata as { gameTime?: { day?: number; hour?: number; minute?: number } } | undefined)?.gameTime;
  // The forecast at each place for when the party would get there (owner 2027-01-02: "ion storm at Ashen Gyre", so a
  // crew can wait it out or go round). Only weather worth a warning is shown, not clear skies or a light breeze.
  const forecastAt = useMemo(() => {
    if (!world || !clock?.day) return null;
    const start = (clock.day - 1) * 24 + (clock.hour ?? 0) + (clock.minute ?? 0) / 60;
    const cache = new Map<number, ReturnType<typeof worldWeatherBlocks>>();
    return (place: { at: { x: number; y: number } }, days: number): WeatherType | null => {
      if (!(days >= 0) || days === Infinity || days > 30) return null;
      const hours = Math.round(start + days * 24);
      let blocks = cache.get(hours);
      if (!blocks) cache.set(hours, (blocks = worldWeatherBlocks(world, Math.floor(hours / 24) + 1, hours % 24)));
      const col = Math.min(blocks.cols - 1, Math.floor(place.at.x / WORLD_WEATHER_BLOCK));
      const row = Math.min(blocks.rows - 1, Math.floor(place.at.y / WORLD_WEATHER_BLOCK));
      const type = blocks.types[row * blocks.cols + col] ?? null;
      return type && !FAIR.has(type) ? type : null;
    };
  }, [world, clock?.day, clock?.hour, clock?.minute]);
  const places = useMemo(() => {
    if (!world) return [];
    // A hidden site is not listed until the Game Master reveals it.
    const hidden = new Set(overworld?.hidden ?? []);
    const sites = new Set(worldSites(world).flatMap((place) => (hidden.has(place.id) ? [] : [place.id])));
    const means: WorldTravelMeans | null = overworld?.means
      ? { ways: new Set(overworld.means), kit: world.kit.travel }
      : null;
    return world.world.places
      .filter((place) => place.rank !== undefined || sites.has(place.id))
      .map((place) => ({
        place,
        days: place.id === here ? -1 : here ? (worldTrip(world, here, place.id, means)?.days ?? Infinity) : 0,
      }))
      .sort((a, b) => a.days - b.days || a.place.name.localeCompare(b.place.name));
  }, [here, overworld?.hidden, overworld?.means, world]);
  const show = (id: string | null) => {
    useGameMenuStore.setState({ page: null, showPlace: id ?? "" });
    onShowRegion?.();
  };
  if (!world) return <div className="gm-window gm-embed is-map">{storyMap}</div>;
  return (
    <div className="gm-maps">
      <section className="gm-window gm-places">
        <h3>{t("game.overworld.places")}</h3>
        <button type="button" className="gm-button is-primary" disabled={!onShowRegion} onClick={() => show(null)}>
          <MapIcon size={16} aria-hidden="true" />
          {t("game.menu.regionMap")}
        </button>
        {onShowRegion ? null : <p>{t("game.menu.regionMapBelow")}</p>}
        <ul className="gm-picks">
          {places.map(({ place, days }) => (
            <li key={place.id}>
              <button type="button" disabled={!onShowRegion} onClick={() => show(place.id)}>
                <span>{place.name}</span>
                <small>
                  {days < 0
                    ? t(
                        at && Math.hypot(place.at.x - at.x, place.at.y - at.y) > worldPlaceReach(place)
                          ? "game.overworld3d.nearest"
                          : "game.overworld.youAreHere",
                      )
                    : days === Infinity
                      ? t("game.menu.noRoute")
                      : here
                        ? days < 1
                          ? t("game.overworld.tripHours", { count: Math.max(1, Math.round(days * 24)) })
                          : t("game.overworld.tripDays", { count: Math.ceil(days * 2 - 0.1) / 2 })
                        : null}
                  {(() => {
                    const ahead = days > 0 ? forecastAt?.(place, days) : null;
                    return ahead ? ` · ${t("game.menu.forecast", { weather: t(`game.combat.weather.type.${ahead}`) })}` : null;
                  })()}
                </small>
              </button>
            </li>
          ))}
        </ul>
      </section>
      <section className="gm-window gm-embed is-map">
        <h3>{t("game.menu.localMap")}</h3>
        {storyMap}
      </section>
    </div>
  );
}
