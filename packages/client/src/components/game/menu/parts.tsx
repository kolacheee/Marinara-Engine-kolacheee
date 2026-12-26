import { useTranslation } from "react-i18next";
import type { MemberBar } from "./member-bars";

/** A key on the keyboard. Hidden where there is no keyboard to press it on. */
export function Key({ name }: { name: string | number }) {
  return (
    <kbd className="gm-key" aria-hidden="true">
      {name}
    </kbd>
  );
}

/** A slanted bar with its name and numbers over it. */
export function Bar({ kind, value, max, short, label, open }: MemberBar & { short?: boolean }) {
  const { t } = useTranslation();
  return (
    <Meter
      label={label ?? t(short ? `game.menu.bar.${kind}.short` : `game.menu.bar.${kind}`)}
      value={value}
      max={max}
      open={open}
      className={`is-${kind}`}
    />
  );
}

export function Meter({
  label,
  value,
  max,
  open,
  className = "",
}: {
  label: string;
  value: number;
  max: number;
  open?: boolean;
  className?: string;
}) {
  const share = max > 0 ? Math.max(0, Math.min(100, (value / max) * 100)) : 0;
  return (
    <span className={`gm-bar ${className}`}>
      <span>
        <em>{label}</em>
        <span>
          <b>{value}</b>
          {open ? null : <>/{max}</>}
        </span>
      </span>
      {open ? null : (
        <i>
          <i style={{ width: `${share}%` }} />
        </i>
      )}
    </span>
  );
}
