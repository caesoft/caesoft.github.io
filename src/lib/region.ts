import region from '../data/region.json';

type Position = readonly [longitude: number, latitude: number];

const outline = region.coordinates.flat() as unknown as Position[];
const longitudes = outline.map(([longitude]) => longitude);
const latitudes = outline.map(([, latitude]) => latitude);
const west = Math.min(...longitudes);
const north = Math.max(...latitudes);
const south = Math.min(...latitudes);

/** Keeps distances true at the middle of the region. */
const horizontalScale = Math.cos((((north + south) / 2) * Math.PI) / 180);

const project = ([longitude, latitude]: Position) => ({
  x: (longitude - west) * horizontalScale,
  y: north - latitude,
});

const width = (Math.max(...longitudes) - west) * horizontalScale;
const height = north - south;

export const regionMap = {
  viewBox: `0 0 ${width.toFixed(3)} ${height.toFixed(3)}`,
  aspectRatio: width / height,
  path: region.coordinates
    .map((ring) => {
      const points = (ring as unknown as Position[]).map((position) => {
        const { x, y } = project(position);
        return `${x.toFixed(3)} ${y.toFixed(3)}`;
      });
      return `M${points.join('L')}Z`;
    })
    .join(''),
};

/** Where a place falls on the map, in percentages of its size. */
export const locate = (position: Position) => {
  const { x, y } = project(position);
  return { left: (x / width) * 100, top: (y / height) * 100 };
};

/** Puts the label on the side that has no neighbour close by. */
export const labelSide = (position: Position, others: Position[]) => {
  const distance = (other: Position) => Math.hypot(other[0] - position[0], other[1] - position[1]);
  const nearest = [...others].sort((a, b) => distance(a) - distance(b))[0];
  return nearest && nearest[0] > position[0] ? 'left' : 'right';
};
