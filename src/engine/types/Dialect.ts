export interface Dialect {
  /**
   * Identificador único.
   */
  readonly id: string;

  /**
   * Nome apresentado ao usuário.
   */
  readonly name: string;

  /**
   * Pequena descrição.
   */
  readonly description: string;

  /**
   * Versão do algoritmo.
   */
  readonly version: string;

  /**
   * Codifica um texto.
   */
  encode(text: string): string;

  /**
   * Decodifica um texto.
   */
  decode(text: string): string;

  /**
   * Indica se este dialeto provavelmente consegue decodificar o texto.
   */
  canDecode(text: string): boolean;
}
