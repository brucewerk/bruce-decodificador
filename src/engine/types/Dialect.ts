export interface Dialect {
  /**
   * Identificador único do dialeto.
   * Ex.: "vog", "num", "morse"
   */
  readonly id: string;

  /**
   * Nome amigável apresentado ao usuário.
   */
  readonly name: string;

  /**
   * Pequena descrição do dialeto.
   */
  readonly description: string;

  /**
   * Converte texto natural para o dialeto.
   */
  encode(text: string): string;

  /**
   * Converte texto do dialeto para linguagem natural.
   */
  decode(text: string): string;
}
