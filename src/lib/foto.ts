import type { Foto } from '../conteudo/tipos';
import { url } from './url';

/** Endereço final da foto: caminhos de public/ ganham a base do site. */
export const srcFoto = (f: Foto) => (f.src.startsWith('/') ? url(f.src) : f.src);
