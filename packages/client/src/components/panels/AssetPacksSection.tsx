import { useId, useState } from "react";
import { useTranslation } from "react-i18next";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Box, ChevronUp, Download, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";
import {
  ASSET_KEY_NAMES,
  ASSET_KEY_STYLES,
  ASSET_PACK_KINDS,
  ASSET_PACK_MAX,
  ASSET_PACK_MAX_BYTES,
  parseAssetPack,
  readAssetKey,
  type AssetPack,
  type AssetPackKind,
} from "@marinara-engine/shared";
import { showConfirmDialog } from "../../lib/app-dialogs";
import { api, getPrivilegedActionErrorMessage } from "../../lib/api-client";
import { downloadJsonFile, sanitizeExportFilenamePart } from "../../lib/download-json";
import { toastError } from "../../lib/error-text";
import { pickFiles } from "../../lib/pick-files";
import { gamePackKeys } from "../../lib/query-keys";
import { IconButton } from "../ui/Button";
import { Input } from "../ui/Input";
import { Modal } from "../ui/Modal";
import { assetPacksChanged } from "../../lib/asset-packs.js";
import { SHEET_BUTTON_PRIMARY } from "../ui/neutral-surface-styles";
import { PanelSection } from "../ui/PanelSection";
import { Select } from "../ui/Select";
import { Switch } from "../ui/Switch";

interface Library {
  packs: Array<{ id: string; name: string; version: number; pieces: number }>;
  stack: string[];
}
/** One model or picture picked on its own, waiting for what it replaces. */
interface Single {
  name: string;
  type: "model" | "image";
  data: string;
}

const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/gu, "-")
    .replace(/^-+|-+$/gu, "")
    .slice(0, 48)
    .replace(/-+$/u, "") || "piece";

/** A file as the data URL a pack holds it by (the browser's own type for a .glb varies). */
const dataUrl = (file: File, type: string) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(`data:${type};base64,${String(reader.result).split(",")[1] ?? ""}`);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });

/** Custom art for the Overworld: import packs or single files, choose which are used, and in what order. */
export function AssetPacksSection() {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const { data } = useQuery({
    queryKey: gamePackKeys.assets,
    queryFn: () => api.get<Library>("/game-asset-packs/library"),
    staleTime: 0,
  });
  const [single, setSingle] = useState<Single | null>(null);
  const refresh = () => qc.invalidateQueries({ queryKey: gamePackKeys.assets });
  const failed = (error: unknown) =>
    toast.error(getPrivilegedActionErrorMessage(error, t("game.assetPacks.importFailed")));

  const restack = useMutation({
    mutationFn: (packIds: string[]) => api.put("/game-asset-packs/stack", { packIds }),
    onSuccess: () => {
      void refresh();
      void assetPacksChanged();
      toast.info(t("game.assetPacks.reload"));
    },
    onError: (error) => toastError(error, t("game.assetPacks.saveFailed")),
  });
  const install = useMutation({
    mutationFn: (definition: string) =>
      api.post<{ status: "added" | "unchanged"; pack: { id: string; name: string }; notes: string[] }>(
        "/game-asset-packs/import",
        { definition },
      ),
    onSuccess: ({ status, pack, notes }) => {
      const key = status === "unchanged" ? "game.tilePacks.importUnchanged" : "game.tilePacks.imported";
      toast.success(t(key, { name: pack.name }));
      for (const note of notes.slice(0, 3)) toast.info(note);
      // A pack just imported is used at once, over the others; one already in use keeps its place.
      const stack = data?.stack ?? [];
      if (stack.includes(pack.id)) {
        void refresh();
        if (status === "added") {
          void assetPacksChanged();
          toast.info(t("game.assetPacks.reload"));
        }
      } else restack.mutate([pack.id, ...stack]);
      setSingle(null);
    },
    onError: failed,
    gcTime: 0,
  });
  const remove = useMutation({
    mutationFn: (id: string) => api.delete(`/game-asset-packs?id=${encodeURIComponent(id)}`),
    onSuccess: () => {
      void assetPacksChanged();
      return refresh();
    },
    onError: (error) => toast.error(getPrivilegedActionErrorMessage(error, t("game.assetPacks.removeFailed"))),
  });
  const busy = restack.isPending || install.isPending || remove.isPending;

  const importDefinition = (definition: string) => {
    const read = parseAssetPack(definition);
    if (read.ok) install.mutate(definition);
    else toast.error(t("game.assetPacks.invalid", { reason: read.issues[0] }));
  };
  const onFile = async (file: File) => {
    try {
      const extension = /\.([^.]+)$/u.exec(file.name)?.[1]?.toLowerCase();
      const name = file.name.replace(/\.[^.]+$/u, "").slice(0, 80);
      const alone = extension === "glb" || extension === "png";
      if (file.size > (alone ? ASSET_PACK_MAX.fileBytes : ASSET_PACK_MAX_BYTES))
        return void toast.error(t("game.assetPacks.tooLarge"));
      if (extension === "glb") setSingle({ name, type: "model", data: await dataUrl(file, "model/gltf-binary") });
      else if (extension === "png") setSingle({ name, type: "image", data: await dataUrl(file, "image/png") });
      else importDefinition(await file.text());
    } catch (error) {
      failed(error);
    }
  };
  const importSingle = (piece: Single, key: string) => {
    const id = `${slug(piece.name)}-${slug(key)}`.slice(0, 64).replace(/-+$/u, "");
    const stored = data?.packs.find((pack) => pack.id === `local/${id}`);
    const pack: AssetPack = {
      assetPackVersion: 1,
      id,
      name: `${piece.name.slice(0, 40)} (${key.slice(key.indexOf(":") + 1).replace("@", ", ")})`.trim().slice(0, 80),
      version: (stored?.version ?? 0) + 1,
      files: [{ id: "file", type: piece.type, data: piece.data }],
      pieces: [{ key, mode: "replace", file: "file" }],
    };
    importDefinition(JSON.stringify(pack));
  };
  const onExport = async (id: string, name: string) => {
    try {
      const { pack } = await api.get<{ pack: AssetPack }>(`/game-asset-packs/pack?id=${encodeURIComponent(id)}`);
      await downloadJsonFile(pack, `${sanitizeExportFilenamePart(name)}.assetpack.json`);
    } catch (error) {
      toastError(error, t("game.assetPacks.exportFailed"));
    }
  };
  const onRemove = async (id: string, name: string) => {
    const confirmed = await showConfirmDialog({
      title: t("game.tilePacks.removeNamed", { name }),
      message: t("game.assetPacks.removeConfirm", { name }),
      confirmLabel: t("game.tilePacks.remove"),
      tone: "destructive",
    });
    if (confirmed) remove.mutate(id);
  };

  if (!data) return null;
  const { stack } = data;
  const place = (id: string) => (stack.includes(id) ? stack.indexOf(id) : stack.length);
  const rows = [...data.packs].sort((a, b) => place(a.id) - place(b.id));
  return (
    <>
      <PanelSection
        title={t("game.assetPacks.section")}
        icon={<Box size="0.8125rem" />}
        action={
          <IconButton
            size="small"
            label={t("game.assetPacks.import")}
            disabled={busy}
            onClick={() =>
              pickFiles({
                accept: ".json,.glb,.png,application/json,model/gltf-binary,image/png",
                onSelect: (files) => void onFile(files[0]!),
              })
            }
          >
            <Upload size="0.75rem" />
          </IconButton>
        }
      >
        <p className="px-2 pt-1 text-xs text-[var(--muted-foreground)]">
          {t(rows.length ? "game.assetPacks.order" : "game.assetPacks.empty")}
        </p>
        {rows.map((pack) => {
          const at = stack.indexOf(pack.id);
          return (
            <div key={pack.id} className="flex items-center gap-1.5 rounded-xl p-2">
              <Switch
                checked={at >= 0}
                disabled={busy}
                aria-label={t("game.assetPacks.use", { name: pack.name })}
                onCheckedChange={(on) =>
                  restack.mutate(on ? [...stack, pack.id] : stack.filter((id) => id !== pack.id))
                }
              />
              <div className="min-w-0 flex-1 pl-1">
                <div className="truncate text-sm font-medium">{pack.name}</div>
                <div className="text-[0.6875rem] text-[var(--muted-foreground)]">
                  {t("game.assetPacks.details", { version: pack.version, count: pack.pieces })}
                </div>
              </div>
              {at > 0 && (
                <IconButton
                  size="small"
                  label={t("game.assetPacks.moveUp", { name: pack.name })}
                  disabled={busy}
                  onClick={() => {
                    const next = [...stack];
                    next.splice(at - 1, 0, ...next.splice(at, 1));
                    restack.mutate(next);
                  }}
                >
                  <ChevronUp size="0.75rem" />
                </IconButton>
              )}
              <IconButton
                size="small"
                label={t("game.tilePacks.exportNamed", { name: pack.name })}
                onClick={() => void onExport(pack.id, pack.name)}
              >
                <Download size="0.75rem" />
              </IconButton>
              <IconButton
                size="small"
                label={t("game.tilePacks.removeNamed", { name: pack.name })}
                disabled={busy}
                onClick={() => void onRemove(pack.id, pack.name)}
              >
                <Trash2 size="0.75rem" />
              </IconButton>
            </div>
          );
        })}
      </PanelSection>
      {single && (
        <SinglePieceModal
          piece={single}
          busy={install.isPending}
          onClose={() => setSingle(null)}
          onImport={(key) => importSingle(single, key)}
        />
      )}
    </>
  );
}

function SinglePieceModal({
  piece,
  busy,
  onClose,
  onImport,
}: {
  piece: Single;
  busy: boolean;
  onClose: () => void;
  onImport: (key: string) => void;
}) {
  const { t } = useTranslation();
  const listId = useId();
  const kinds = (Object.keys(ASSET_PACK_KINDS) as AssetPackKind[]).filter(
    (kind) => ASSET_PACK_KINDS[kind] === piece.type,
  );
  const [kind, setKind] = useState<AssetPackKind>(kinds[0]!);
  const [name, setName] = useState("");
  const [style, setStyle] = useState("");
  const key = `${kind}:${name.trim()}${style ? `@${style}` : ""}`;
  const known = ASSET_KEY_NAMES[kind].includes(name.trim()) && readAssetKey(key) !== null;
  const styles = ASSET_KEY_STYLES[kind];
  return (
    <Modal
      open
      onClose={onClose}
      closeDisabled={busy}
      title={t("game.assetPacks.singleTitle", { name: piece.name })}
      width="max-w-md"
      footer={
        <button type="button" className={SHEET_BUTTON_PRIMARY} disabled={busy || !known} onClick={() => onImport(key)}>
          {t("game.assetPacks.singleImport")}
        </button>
      }
    >
      <div className="space-y-3 text-sm">
        {kinds.length > 1 && (
          <label className="block space-y-1">
            <span>{t("game.assetPacks.kind")}</span>
            <Select
              label={t("game.assetPacks.kind")}
              value={kind}
              onChange={(next) => {
                setKind(next as AssetPackKind);
                setName("");
                setStyle("");
              }}
              className="mari-chrome-field h-9 w-full py-0 pl-3 pr-8"
              options={kinds.map((value) => ({ value, label: t(`game.assetPacks.kinds.${value}`) }))}
            />
          </label>
        )}
        <label className="block space-y-1">
          <span>{t("game.assetPacks.replaces")}</span>
          <Input
            className="h-9 w-full px-3"
            list={listId}
            value={name}
            placeholder={ASSET_KEY_NAMES[kind][0]}
            onChange={(event) => setName(event.target.value)}
          />
          <datalist id={listId}>
            {ASSET_KEY_NAMES[kind].map((value) => (
              <option key={value} value={value} />
            ))}
          </datalist>
          <span className="block text-xs text-[var(--muted-foreground)]">
            {t(name.trim() && !known ? "game.assetPacks.unknown" : "game.assetPacks.replacesHelp")}
          </span>
        </label>
        {styles.length > 0 && (
          <label className="block space-y-1">
            <span>{t("game.assetPacks.style")}</span>
            <Select
              label={t("game.assetPacks.style")}
              value={style}
              onChange={setStyle}
              className="mari-chrome-field h-9 w-full py-0 pl-3 pr-8"
              options={[
                { value: "", label: t("game.assetPacks.everyStyle") },
                ...styles.map((value) => ({ value, label: value.replaceAll("_", " ") })),
              ]}
            />
          </label>
        )}
      </div>
    </Modal>
  );
}
