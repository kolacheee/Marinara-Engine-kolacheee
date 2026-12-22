import { cn } from "../../lib/utils";

interface GameTravelViewProps {
  /** Ambient overlay for the travel/rest state. */
  children: React.ReactNode;
  /** The map or a dungeon shows behind: clicks on empty space go through to it. */
  passThrough?: boolean;
}

export function GameTravelView({ children, passThrough = false }: GameTravelViewProps) {
  return (
    <div className={cn("relative flex flex-1 flex-col overflow-hidden", passThrough && "pointer-events-none")}>
      {/* Ambient overlay with warm tones */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-amber-900/10 via-transparent to-amber-950/20" />

      {/* Content (narration + input) */}
      {children}
    </div>
  );
}
