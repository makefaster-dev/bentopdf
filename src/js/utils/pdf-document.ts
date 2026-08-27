import './map-upsert-polyfill.js';
import * as pdfjsLib from 'pdfjs-dist';
import './setup-pdf-worker.js';
import type { DocumentInitParameters } from 'pdfjs-dist/types/src/display/api';

/**
 * Wrapper for pdfjsLib.getDocument that adds the required wasmUrl configuration.
 * Use this instead of calling pdfjsLib.getDocument directly.
 *
 * Lives in its own module (rather than utils/helpers.ts) so that pages which
 * never open a PDF do not pull the PDF engine into their entry chunk.
 * @param src The source to load (url string, typed array, or parameters object)
 * @returns The PDF loading task
 */
export function getPDFDocument(
  src: string | Uint8Array | ArrayBuffer | DocumentInitParameters
) {
  let params: DocumentInitParameters;

  if (typeof src === 'string') {
    params = { url: src };
  } else if (src instanceof Uint8Array || src instanceof ArrayBuffer) {
    params = { data: src };
  } else {
    params = src;
  }

  return pdfjsLib.getDocument({
    ...params,
    wasmUrl: import.meta.env.BASE_URL + 'pdfjs-viewer/wasm/',
  });
}
