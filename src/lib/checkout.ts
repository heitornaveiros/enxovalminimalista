/** Adiciona ao link do checkout os parâmetros UTM da URL atual. */
export function checkoutUrlWithUtm(base: string, currentSearch: string): string {
  const url = new URL(base);
  new URLSearchParams(currentSearch).forEach((value, key) => {
    if (key.toLowerCase().startsWith("utm_")) url.searchParams.set(key, value);
  });
  return url.toString();
}
