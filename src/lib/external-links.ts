import type { HastPluginDefinition } from 'satteri';
import { useTexts } from '../i18n/index.ts';
import type { Locale } from '../i18n/locales.ts';

export const EXTERNAL_LINK_REL = 'noopener noreferrer';

/** Returns true for http(s) URLs outside the given origin. */
export function isExternalUrl(href: string, origin?: string): boolean {
  if (!/^https?:\/\//i.test(href)) return false;
  try {
    const targetOrigin = new URL(href).origin;
    return origin ? targetOrigin !== new URL(origin).origin : true;
  } catch {
    return false;
  }
}

/** Infers the content locale from a Markdown entry file URL. */
export function localeFromFileUrl(fileURL?: URL): Locale {
  return fileURL?.pathname.endsWith('/en.md') ? 'en' : 'pt';
}

/** Marks external Markdown links to open in a new tab with a screen-reader notice. */
export const externalLinksHastPlugin = (origin: string): HastPluginDefinition => ({
  name: 'external-links',
  element: {
    filter: ['a'],
    visit(node, ctx) {
      const href = typeof node.properties?.href === 'string' ? node.properties.href : undefined;
      if (!href || !isExternalUrl(href, origin)) return;
      const label = useTexts(localeFromFileUrl(ctx.fileURL)).nav.newTab;
      ctx.setProperty(node, 'target', '_blank');
      ctx.setProperty(node, 'rel', EXTERNAL_LINK_REL);
      ctx.appendChild(node, {
        type: 'element',
        tagName: 'span',
        properties: { className: ['sr-only'] },
        children: [{ type: 'text', value: ` (${label})` }],
      });
    },
  },
});
