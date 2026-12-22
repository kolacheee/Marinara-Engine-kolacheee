export type PersonColours = Record<"skin" | "hair" | "main" | "second" | "accent" | "leather" | "eye", string> &
  Partial<Record<"metal" | "white" | "horn", string>>;
export interface PersonLook {
  id: string;
  race: string;
  sex: "f" | "m" | "x";
  kid?: boolean;
  role?: string;
}
export declare function people(): Promise<Record<string, { share: number; looks: PersonLook[] }>>;
export declare function personColours(set: string, id: string, seed?: number): Promise<PersonColours>;
export declare function personSheet(set: string, id: string, colours: PersonColours): Promise<HTMLCanvasElement>;
