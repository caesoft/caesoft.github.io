import texts from './pt-BR.json';

export { texts };

/** Replaces every {placeholder} in one pass, so a value is never read as a placeholder. */
export const fill = (template: string, values: Record<string, string | number>): string =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => {
    const value = values[key];
    if (value === undefined) throw new Error(`Missing "${key}" in "${template}"`);
    return String(value);
  });
