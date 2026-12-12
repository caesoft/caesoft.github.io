import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import satori from 'satori';
import sharp from 'sharp';
import symbol from '../assets/brand/symbol.svg?raw';
import { site } from './data.ts';

interface OgImage {
  title: string;
  detail?: string | undefined;
}

type Style = Record<string, string | number>;
interface Node {
  type: string;
  props: {
    style: Style;
    children?: string | Node[];
    src?: string;
    width?: number;
    height?: number;
  };
}

const SIZE = { width: 1200, height: 630 };
const LONG_TITLE = 30;

const require = createRequire(import.meta.url);
const font = (weight: 400 | 600) =>
  readFile(require.resolve(`@fontsource/sora/files/sora-latin-${weight}-normal.woff`));
const fonts = Promise.all([font(400), font(600)]);

const box = (style: Style, children?: string | Node[]): Node => ({
  type: 'div',
  props: { style: { display: 'flex', ...style }, ...(children !== undefined && { children }) },
});

const symbolImage = (color: string, width: number): Node => ({
  type: 'img',
  props: {
    style: {},
    width,
    height: Math.round((width * 460) / 912),
    src: `data:image/svg+xml;base64,${Buffer.from(symbol.replace('currentColor', color)).toString('base64')}`,
  },
});

export async function renderOgImage({ title, detail }: OgImage): Promise<Uint8Array<ArrayBuffer>> {
  const [regular, bold] = await fonts;
  const svg = await satori(
    box(
      {
        width: '100%',
        height: '100%',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 72,
        background: '#0C091F',
        color: '#ECF2F9',
      },
      [
        box({ flexDirection: 'column' }, [
          box(
            {
              fontSize: title.length > LONG_TITLE ? 68 : 104,
              fontWeight: 600,
              lineHeight: 1.12,
              letterSpacing: '-0.035em',
            },
            title,
          ),
          ...(detail ? [box({ marginTop: 28, fontSize: 32, color: '#B0A5FF' }, detail)] : []),
        ]),
        box({ alignItems: 'center', justifyContent: 'space-between' }, [
          box({ fontSize: 28, color: '#BDB9D6' }, new URL(site.url).host),
          box({ background: '#593EFF', padding: '26px 40px', borderRadius: '0 32px 32px 32px' }, [
            symbolImage('#ECF2F9', 220),
          ]),
        ]),
      ],
    ) as Parameters<typeof satori>[0],
    {
      ...SIZE,
      fonts: [
        { name: 'Sora', data: regular, weight: 400, style: 'normal' },
        { name: 'Sora', data: bold, weight: 600, style: 'normal' },
      ],
    },
  );
  return new Uint8Array(await sharp(Buffer.from(svg)).png({ palette: true }).toBuffer());
}
