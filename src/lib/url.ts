/** Monta um endereço interno sob o subcaminho do site (ex.: /proex-demo/). */
export function url(caminho: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const resto = caminho.replace(/^\/+/, '');
  return `${base}/${resto}`;
}
