/**
 * Render lucide icons without putting the full icon registry on the
 * critical path: the library is loaded on demand the first time icons
 * are rendered, so entry pages ship without it.
 */
type IconAttrs = Record<string, string>;

let lucideModule: Promise<typeof import('lucide')> | null = null;

function loadLucide() {
  if (!lucideModule) lucideModule = import('lucide');
  return lucideModule;
}

export async function renderIcons(attrs?: IconAttrs): Promise<void> {
  const { createIcons, icons } = await loadLucide();
  createIcons(attrs ? { icons, attrs } : { icons });
}
