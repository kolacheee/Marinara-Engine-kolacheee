// ──────────────────────────────────────────────
// UI overhaul: Library › Assets › All images (QC panel 7 p10-12, owner's call)
//
// Every picture in one dense grid: character and persona avatars, galleries and character sheets, sprites, chat
// pictures and the profile-wide gallery (backgrounds keep their own tab). Filter by owner and kind; open, download
// or delete each one through the routes its own page already uses.
// ──────────────────────────────────────────────
import { useMemo, useState, type MouseEvent } from "react";
import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { Download, Expand, Trash2 } from "lucide-react";
import { BACKGROUND_THUMBNAIL_WIDTH } from "@marinara-engine/shared";
import { api } from "../../lib/api-client";
import { showConfirmDialog } from "../../lib/app-dialogs";
import { saveExportUrl } from "../../lib/file-download";
import { queryClient } from "../../lib/query-client";
import { ImageViewer } from "../ui/ImageViewer";
import { AssetsTitle } from "./AssetsTabs";
import { LibraryPageCount } from "./LibraryPageCount";
import { LibraryHeadActions } from "./HeadActions";
import { KitEmpty, KitMoreButton, useKitMenu, type KitAction } from "./LibraryKit";
import { LibrarySearch, LibraryToolbar } from "./LibraryTables";
import { ToolbarSelect } from "./ToolbarSelect";

type ImageKind = "avatar" | "gallery" | "sheet" | "sprite" | "chat" | "global";

/** One picture, as GET /api/all-images lists it. */
type AllImage = {
  key: string;
  kind: ImageKind;
  ownerType: "character" | "persona" | "chat" | null;
  ownerId: string | null;
  ownerName: string;
  label: string;
  url: string;
  deleteUrl: string | null;
  createdAt: string;
};

const KINDS: readonly ImageKind[] = ["avatar", "gallery", "sheet", "sprite", "chat", "global"];
const ALL = "all";
const allImagesKey = ["all-images"] as const;

/** A smaller copy for the grid where the route makes one (sprites are served as they are). */
const thumb = (image: AllImage) =>
  image.kind === "sprite"
    ? image.url
    : `${image.url}${image.url.includes("?") ? "&" : "?"}w=${BACKGROUND_THUMBNAIL_WIDTH}`;

const fileName = (image: AllImage) => {
  const path = image.url.split("?")[0] ?? "";
  return decodeURIComponent(path.slice(path.lastIndexOf("/") + 1)) || "image.png";
};

export function AllImagesPage() {
  const { t } = useTranslation();
  const images = useQuery({ queryKey: allImagesKey, queryFn: () => api.get<AllImage[]>("/all-images") });
  const [search, setSearch] = useState("");
  const [owner, setOwner] = useState<string>(ALL);
  const [kind, setKind] = useState<ImageKind | typeof ALL>(ALL);
  const [openKey, setOpenKey] = useState<string | null>(null);
  const menu = useKitMenu();

  const all = useMemo(() => images.data ?? [], [images.data]);
  const ownerKey = (image: AllImage) => (image.ownerType ? `${image.ownerType}:${image.ownerId}` : "global");
  const owners = useMemo(() => {
    const seen = new Map<string, { label: string; type: AllImage["ownerType"] }>();
    for (const image of all)
      if (!seen.has(ownerKey(image)))
        seen.set(ownerKey(image), {
          type: image.ownerType,
          label: image.ownerType ? image.ownerName || t("allImages.unnamed") : t("allImages.kind.global"),
        });
    const order = { character: 0, persona: 1, chat: 2 } as const;
    return [...seen.entries()].sort(
      ([, a], [, b]) => (a.type ? order[a.type] : 3) - (b.type ? order[b.type] : 3) || a.label.localeCompare(b.label),
    );
  }, [all, t]);

  const query = search.trim().toLowerCase();
  const shown = useMemo(
    () =>
      all.filter(
        (image) =>
          (kind === ALL || image.kind === kind) &&
          (owner === ALL || ownerKey(image) === owner) &&
          (!query || `${image.ownerName} ${image.label}`.toLowerCase().includes(query)),
      ),
    [all, kind, owner, query],
  );
  const openIndex = openKey ? shown.findIndex((image) => image.key === openKey) : -1;

  const kindLabel = (image: AllImage) => t(`allImages.kind.${image.kind}`);
  const ownerLabel = (image: AllImage) =>
    image.ownerType ? image.ownerName || t("allImages.unnamed") : t("allImages.kind.global");
  const title = (image: AllImage) => [ownerLabel(image), image.label || kindLabel(image)].join(" · ");

  const remove = async (image: AllImage) => {
    if (!image.deleteUrl) return;
    const confirmed = await showConfirmDialog({
      title: t("allImages.deleteTitle"),
      message: t("allImages.deleteMessage", { kind: kindLabel(image).toLowerCase(), owner: ownerLabel(image) }),
      confirmLabel: t("lorebook.editor.batch.delete"),
      tone: "destructive",
    });
    if (!confirmed) return;
    try {
      await api.delete(image.deleteUrl);
      if (openKey === image.key) setOpenKey(null);
      toast.success(t("allImages.deleted"));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : t("allImages.deleteFailed"));
    } finally {
      for (const queryKey of [allImagesKey, ["characters"], ["personas"], ["gallery"], ["global-gallery"], ["sprites"]])
        void queryClient.invalidateQueries({ queryKey });
    }
  };

  const actions = (image: AllImage): KitAction[] => [
    { key: "open", label: t("allImages.open"), icon: <Expand size={14} />, onSelect: () => setOpenKey(image.key) },
    {
      key: "download",
      label: t("allImages.download"),
      icon: <Download size={14} />,
      onSelect: () => void saveExportUrl(image.url, fileName(image)),
    },
    ...(image.deleteUrl
      ? [
          {
            key: "delete",
            label: t("lorebook.editor.batch.delete"),
            icon: <Trash2 size={14} />,
            danger: true,
            onSelect: () => void remove(image),
          } satisfies KitAction,
        ]
      : []),
  ];

  return (
    <section className="ov-list ov-allimages" data-component="AllImagesPage">
      <header className="ov-gallery__head">
        <AssetsTitle
          count={<LibraryPageCount text={images.data ? t("allImages.count", { count: all.length }) : null} />}
        >
          <h1 data-mari-part="page-title">{t("library.sections.allImages")}</h1>
        </AssetsTitle>
        <LibraryHeadActions menuTitle={t("library.sections.allImages")} actions={[]} />
      </header>
      <LibraryToolbar
        search={<LibrarySearch value={search} onChange={setSearch} placeholder={t("allImages.search")} />}
        kind={
          <>
            <ToolbarSelect<string>
              value={owner}
              onChange={setOwner}
              label={t("allImages.owner")}
              options={[
                { value: ALL, label: t("allImages.allOwners") },
                ...owners.map(([value, entry]) => ({
                  value,
                  label: entry.type ? `${entry.label} (${t(`allImages.ownerType.${entry.type}`)})` : entry.label,
                })),
              ]}
            />
            <ToolbarSelect<ImageKind | typeof ALL>
              value={kind}
              onChange={setKind}
              label={t("allImages.kindLabel")}
              options={[
                { value: ALL, label: t("allImages.allKinds") },
                ...KINDS.map((value) => ({ value, label: t(`allImages.kind.${value}`) })),
              ]}
            />
          </>
        }
      />
      {images.isPending ? (
        <p className="ov-gallery__note" role="status">
          {t("allImages.loading")}
        </p>
      ) : images.isError ? (
        <p className="ov-gallery__note">{t("allImages.loadFailed")}</p>
      ) : all.length === 0 ? (
        <KitEmpty title={t("allImages.emptyTitle")} text={t("allImages.emptyText")} />
      ) : shown.length === 0 ? (
        <p className="ov-gallery__note">{t("allImages.noMatch")}</p>
      ) : (
        <>
          <p className="ov-allimages__count">{t("allImages.count", { count: shown.length })}</p>
          <ul className="ov-allimages__grid" aria-label={t("library.sections.allImages")}>
            {shown.map((image) => (
              <li
                key={image.key}
                className="ov-allimages__tile"
                onContextMenu={(event) => menu.openFromEvent(event, title(image), actions(image))}
              >
                <button
                  type="button"
                  className="ov-allimages__open"
                  data-fit={image.kind === "sprite" ? "contain" : undefined}
                  onClick={() => setOpenKey(image.key)}
                  aria-label={t("allImages.openNamed", { name: title(image) })}
                  title={title(image)}
                >
                  <img src={thumb(image)} alt="" loading="lazy" decoding="async" />
                </button>
                <span className="ov-allimages__caption">
                  <span className="ov-allimages__owner">{ownerLabel(image)}</span>
                  <span className="ov-allimages__kind">{image.label || kindLabel(image)}</span>
                </span>
                <KitMoreButton
                  className="ov-allimages__more"
                  label={t("allImages.moreFor", { name: title(image) })}
                  title={t("allImages.more")}
                  onOpen={(event: MouseEvent<HTMLButtonElement>) =>
                    menu.openFromEvent(event, title(image), actions(image), "button")
                  }
                />
              </li>
            ))}
          </ul>
        </>
      )}
      {menu.node}
      {openIndex >= 0 ? (
        <ImageViewer
          title={title(shown[openIndex]!)}
          src={shown[openIndex]!.url}
          alt={title(shown[openIndex]!)}
          items={shown.map((image) => ({ url: image.url, alt: title(image) }))}
          index={openIndex}
          onIndexChange={(index) => setOpenKey(shown[index]?.key ?? null)}
          onClose={() => setOpenKey(null)}
        />
      ) : null}
    </section>
  );
}
