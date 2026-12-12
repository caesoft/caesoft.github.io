/** Social image of a page: /sobre -> /og/sobre.png */
export const ogImagePath = (path: string) => `/og${path === '/' ? '/index' : path}.png`;
