export type DialectType = "vog" | "num";
export type ModeType = "encode" | "decode";

export interface TranslationHistory {
  id: string;

  dialect: DialectType;

  mode: ModeType;

  input: string;

  output: string;

  title: string;

  tags: string[];

  favorite: boolean;

  createdAt: Date;
}
