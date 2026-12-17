import { describe, expect, it } from 'vitest';
import { isExternalUrl, localeFromFileUrl } from '../../src/lib/external-links.ts';

const ORIGIN = 'https://caesoft.github.io';

describe('isExternalUrl', () => {
  it('given external http or https links, when checked, then returns true', () => {
    expect(isExternalUrl('https://www.instagram.com/caesoft.uepa', ORIGIN)).toBe(true);
    expect(isExternalUrl('http://example.com/path', ORIGIN)).toBe(true);
    expect(isExternalUrl('HTTPS://github.com/caesoft/caesoft.github.io', ORIGIN)).toBe(true);
  });

  it('given same-origin, lookalike, relative, hash, mailto or tel links, when checked, then returns false or distinguishes lookalikes', () => {
    expect(isExternalUrl('https://caesoft.github.io/curso', ORIGIN)).toBe(false);
    expect(isExternalUrl('https://caesoft.github.io.evil.com', ORIGIN)).toBe(true);
    expect(isExternalUrl('/curso', ORIGIN)).toBe(false);
    expect(isExternalUrl('#conteudo', ORIGIN)).toBe(false);
    expect(isExternalUrl('mailto:caesoft@aluno.uepa.br', ORIGIN)).toBe(false);
    expect(isExternalUrl('tel:+5591983638964', ORIGIN)).toBe(false);
    expect(isExternalUrl('https://[invalid', ORIGIN)).toBe(false);
  });
});

describe('localeFromFileUrl', () => {
  it('given markdown file URLs, when inspected, then resolves pt or en', () => {
    expect(localeFromFileUrl(new URL('file:///repo/src/content/guide/tips/en.md'))).toBe('en');
    expect(localeFromFileUrl(new URL('file:///repo/src/content/guide/tips/pt.md'))).toBe('pt');
    expect(localeFromFileUrl(undefined)).toBe('pt');
  });
});
