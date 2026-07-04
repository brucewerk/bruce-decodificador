/**
 * Remove acentos preservando a letra.
 *
 * Exemplos:
 * Á -> A
 * ã -> a
 * Ç -> C
 * ç -> c
 */
export function normalizeLetter(char: string): string {
  return char.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
