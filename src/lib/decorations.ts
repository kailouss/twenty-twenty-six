export interface DecorationPart {
  id: string;
  tag: 'path' | 'circle' | 'rect' | 'ellipse' | 'polygon';
  attrs: Record<string, string | number>;
  fill: string;
}

export interface BrushStroke {
  d: string;
  color: string;
  width: number;
}

export interface DecorationTemplate {
  id: string;
  name: string;
  defaultSize: number;
  parts: DecorationPart[];
  brushStrokes: BrushStroke[];
  isCustomCopy?: boolean;
}

export interface PlacedDecoration {
  instanceId: string;
  templateId: string;
  x: number; // SVG coordinate (0..1280)
  y: number; // SVG coordinate (0..720)
  scale: number;
  rotation: number; // degrees
}

export const PAINT_PALETTE = [
  '#D9383A', // Christmas Red
  '#FF4D6D', // Berry Pink
  '#F79256', // Gingerbread Orange
  '#FFD166', // Festive Gold
  '#FFF8DC', // Cream White
  '#FFFFFF', // Pure Snow White
  '#1F7A53', // Pine Green
  '#06D6A0', // Mint Emerald
  '#4CC9F0', // Ice Cyan
  '#2EA8E6', // Sky Blue
  '#7B5EA7', // Winter Purple
  '#B56532', // Warm Wood
  '#4A3B32', // Dark Cocoa
  '#1E2538', // Midnight Navy
];

/**
 * 12 Christmas-themed decorations.
 * Every part has crisp outlines so users can click any region with the Bucket Paint tool
 * or paint freely on top with the Brush tool, then Save a copy to the sidebar.
 */
export const INITIAL_DECORATIONS: DecorationTemplate[] = [
  {
    id: 'socks',
    name: 'Socks',
    defaultSize: 76,
    brushStrokes: [],
    parts: [
      {
        id: 'sock-body',
        tag: 'path',
        attrs: { d: 'M 36 24 L 66 24 L 66 58 C 66 72, 54 84, 34 84 C 20 84, 16 74, 20 64 C 24 56, 36 56, 36 48 Z' },
        fill: '#D9383A',
      },
      {
        id: 'sock-heel',
        tag: 'path',
        attrs: { d: 'M 54 54 C 60 54, 66 60, 66 68 C 58 72, 50 66, 54 54 Z' },
        fill: '#FFD166',
      },
      {
        id: 'sock-toe',
        tag: 'path',
        attrs: { d: 'M 20 64 C 28 62, 34 72, 30 83 C 19 82, 16 73, 20 64 Z' },
        fill: '#FFD166',
      },
      {
        id: 'sock-cuff',
        tag: 'rect',
        attrs: { x: 31, y: 14, width: 40, height: 15, rx: 6 },
        fill: '#FFFFFF',
      },
    ],
  },
  {
    id: 'christmas-ball',
    name: 'Christmas Ball',
    defaultSize: 64,
    brushStrokes: [],
    parts: [
      {
        id: 'ball-ring',
        tag: 'circle',
        attrs: { cx: 50, cy: 14, r: 6 },
        fill: '#FFD166',
      },
      {
        id: 'ball-cap',
        tag: 'rect',
        attrs: { x: 40, y: 18, width: 20, height: 11, rx: 3 },
        fill: '#FFD166',
      },
      {
        id: 'ball-body',
        tag: 'circle',
        attrs: { cx: 50, cy: 58, r: 30 },
        fill: '#FF4D6D',
      },
      {
        id: 'ball-band',
        tag: 'path',
        attrs: { d: 'M 21 52 Q 35 42 50 52 Q 65 62 79 52 L 79 66 Q 65 76 50 66 Q 35 56 21 66 Z' },
        fill: '#FFD166',
      },
      {
        id: 'ball-star',
        tag: 'polygon',
        attrs: { points: '50,48 53,55 60,56 55,61 56,68 50,64 44,68 45,61 40,56 47,55' },
        fill: '#FFFFFF',
      },
    ],
  },
  {
    id: 'gift',
    name: 'Gifts',
    defaultSize: 82,
    brushStrokes: [],
    parts: [
      {
        id: 'gift-box',
        tag: 'rect',
        attrs: { x: 20, y: 40, width: 60, height: 46, rx: 5 },
        fill: '#D9383A',
      },
      {
        id: 'gift-lid',
        tag: 'rect',
        attrs: { x: 15, y: 28, width: 70, height: 15, rx: 4 },
        fill: '#FF4D6D',
      },
      {
        id: 'gift-ribbon-v',
        tag: 'rect',
        attrs: { x: 43, y: 28, width: 14, height: 58, rx: 2 },
        fill: '#FFD166',
      },
      {
        id: 'gift-bow-l',
        tag: 'path',
        attrs: { d: 'M 48 28 C 32 10, 18 16, 28 28 Z' },
        fill: '#FFD166',
      },
      {
        id: 'gift-bow-r',
        tag: 'path',
        attrs: { d: 'M 52 28 C 68 10, 82 16, 72 28 Z' },
        fill: '#FFD166',
      },
    ],
  },
  {
    id: 'ribbon',
    name: 'Ribbons',
    defaultSize: 74,
    brushStrokes: [],
    parts: [
      {
        id: 'ribbon-tail-l',
        tag: 'polygon',
        attrs: { points: '44,48 24,84 36,78 44,86 50,52' },
        fill: '#D9383A',
      },
      {
        id: 'ribbon-tail-r',
        tag: 'polygon',
        attrs: { points: '56,48 76,84 64,78 56,86 50,52' },
        fill: '#D9383A',
      },
      {
        id: 'ribbon-loop-l',
        tag: 'path',
        attrs: { d: 'M 48 44 C 24 18, 10 38, 22 54 C 30 62, 44 54, 48 48 Z' },
        fill: '#FF4D6D',
      },
      {
        id: 'ribbon-loop-r',
        tag: 'path',
        attrs: { d: 'M 52 44 C 76 18, 90 38, 78 54 C 70 62, 56 54, 52 48 Z' },
        fill: '#FF4D6D',
      },
      {
        id: 'ribbon-knot',
        tag: 'circle',
        attrs: { cx: 50, cy: 46, r: 10 },
        fill: '#FFD166',
      },
    ],
  },
  {
    id: 'candle',
    name: 'Candles',
    defaultSize: 72,
    brushStrokes: [],
    parts: [
      {
        id: 'candle-holder',
        tag: 'path',
        attrs: { d: 'M 22 80 L 78 80 L 70 90 L 30 90 Z' },
        fill: '#FFD166',
      },
      {
        id: 'candle-body',
        tag: 'rect',
        attrs: { x: 35, y: 36, width: 30, height: 44, rx: 4 },
        fill: '#D9383A',
      },
      {
        id: 'candle-drip',
        tag: 'path',
        attrs: { d: 'M 35 36 L 65 36 L 65 48 Q 58 55 54 46 Q 48 58 42 46 Q 38 52 35 46 Z' },
        fill: '#FFF8DC',
      },
      {
        id: 'candle-flame-outer',
        tag: 'path',
        attrs: { d: 'M 50 10 C 60 22, 60 34, 50 36 C 40 34, 40 22, 50 10 Z' },
        fill: '#F79256',
      },
      {
        id: 'candle-flame-inner',
        tag: 'path',
        attrs: { d: 'M 50 19 C 55 26, 55 33, 50 34 C 45 33, 45 26, 50 19 Z' },
        fill: '#FFD166',
      },
    ],
  },
  {
    id: 'christmas-leafs',
    name: 'Christmas Leafs',
    defaultSize: 76,
    brushStrokes: [],
    parts: [
      {
        id: 'leaf-l',
        tag: 'path',
        attrs: { d: 'M 50 52 C 34 32, 18 32, 12 46 C 22 50, 20 62, 16 70 C 30 70, 42 64, 50 52 Z' },
        fill: '#1F7A53',
      },
      {
        id: 'leaf-r',
        tag: 'path',
        attrs: { d: 'M 50 52 C 66 32, 82 32, 88 46 C 78 50, 80 62, 84 70 C 70 70, 58 64, 50 52 Z' },
        fill: '#1F7A53',
      },
      {
        id: 'leaf-top',
        tag: 'path',
        attrs: { d: 'M 50 48 C 36 30, 38 18, 50 12 C 62 18, 64 30, 50 48 Z' },
        fill: '#06D6A0',
      },
      {
        id: 'berry-1',
        tag: 'circle',
        attrs: { cx: 43, cy: 56, r: 7 },
        fill: '#D9383A',
      },
      {
        id: 'berry-2',
        tag: 'circle',
        attrs: { cx: 57, cy: 56, r: 7 },
        fill: '#D9383A',
      },
      {
        id: 'berry-3',
        tag: 'circle',
        attrs: { cx: 50, cy: 46, r: 7.5 },
        fill: '#FF4D6D',
      },
    ],
  },
  {
    id: 'chandelier',
    name: 'Chandelier',
    defaultSize: 135,
    brushStrokes: [],
    parts: [
      {
        id: 'chand-stem',
        tag: 'rect',
        attrs: { x: 46, y: 6, width: 8, height: 48, rx: 3 },
        fill: '#FFD166',
      },
      {
        id: 'chand-arm-l',
        tag: 'path',
        attrs: { d: 'M 50 54 Q 24 68 18 46 L 26 46 Q 30 58 50 46 Z' },
        fill: '#FFD166',
      },
      {
        id: 'chand-arm-r',
        tag: 'path',
        attrs: { d: 'M 50 54 Q 76 68 82 46 L 74 46 Q 70 58 50 46 Z' },
        fill: '#FFD166',
      },
      {
        id: 'chand-hub',
        tag: 'circle',
        attrs: { cx: 50, cy: 58, r: 10 },
        fill: '#F79256',
      },
      {
        id: 'chand-candle-l',
        tag: 'rect',
        attrs: { x: 17, y: 30, width: 10, height: 18, rx: 2 },
        fill: '#FFF8DC',
      },
      {
        id: 'chand-candle-c',
        tag: 'rect',
        attrs: { x: 45, y: 32, width: 10, height: 18, rx: 2 },
        fill: '#FFF8DC',
      },
      {
        id: 'chand-candle-r',
        tag: 'rect',
        attrs: { x: 73, y: 30, width: 10, height: 18, rx: 2 },
        fill: '#FFF8DC',
      },
      {
        id: 'chand-flame-l',
        tag: 'circle',
        attrs: { cx: 22, cy: 23, r: 5.5 },
        fill: '#FFD166',
      },
      {
        id: 'chand-flame-c',
        tag: 'circle',
        attrs: { cx: 50, cy: 25, r: 5.5 },
        fill: '#FFD166',
      },
      {
        id: 'chand-flame-r',
        tag: 'circle',
        attrs: { cx: 78, cy: 23, r: 5.5 },
        fill: '#FFD166',
      },
    ],
  },
  {
    id: 'bushes',
    name: 'Bushes',
    defaultSize: 92,
    brushStrokes: [],
    parts: [
      {
        id: 'bush-pot',
        tag: 'polygon',
        attrs: { points: '30,68 70,68 64,90 36,90' },
        fill: '#B56532',
      },
      {
        id: 'bush-rim',
        tag: 'rect',
        attrs: { x: 26, y: 60, width: 48, height: 10, rx: 4 },
        fill: '#D9383A',
      },
      {
        id: 'bush-lower',
        tag: 'ellipse',
        attrs: { cx: 50, cy: 48, rx: 32, ry: 20 },
        fill: '#1F7A53',
      },
      {
        id: 'bush-upper',
        tag: 'ellipse',
        attrs: { cx: 50, cy: 32, rx: 24, ry: 17 },
        fill: '#06D6A0',
      },
      {
        id: 'bush-snow',
        tag: 'path',
        attrs: { d: 'M 30 26 Q 50 10 70 26 Q 60 32 50 26 Q 40 32 30 26 Z' },
        fill: '#FFFFFF',
      },
    ],
  },
  {
    id: 'flowers',
    name: 'Flowers',
    defaultSize: 74,
    brushStrokes: [],
    parts: [
      {
        id: 'fl-p1',
        tag: 'ellipse',
        attrs: { cx: 50, cy: 24, rx: 12, ry: 20 },
        fill: '#D9383A',
      },
      {
        id: 'fl-p2',
        tag: 'ellipse',
        attrs: { cx: 74, cy: 42, rx: 20, ry: 12 },
        fill: '#D9383A',
      },
      {
        id: 'fl-p3',
        tag: 'ellipse',
        attrs: { cx: 65, cy: 70, rx: 12, ry: 20 },
        fill: '#FF4D6D',
      },
      {
        id: 'fl-p4',
        tag: 'ellipse',
        attrs: { cx: 35, cy: 70, rx: 12, ry: 20 },
        fill: '#FF4D6D',
      },
      {
        id: 'fl-p5',
        tag: 'ellipse',
        attrs: { cx: 26, cy: 42, rx: 20, ry: 12 },
        fill: '#D9383A',
      },
      {
        id: 'fl-center',
        tag: 'circle',
        attrs: { cx: 50, cy: 50, r: 12 },
        fill: '#FFD166',
      },
    ],
  },
  {
    id: 'wreath',
    name: 'Wreath',
    defaultSize: 88,
    brushStrokes: [],
    parts: [
      {
        id: 'wreath-outer',
        tag: 'circle',
        attrs: { cx: 50, cy: 52, r: 34 },
        fill: '#1F7A53',
      },
      {
        id: 'wreath-inner',
        tag: 'circle',
        attrs: { cx: 50, cy: 52, r: 16 },
        fill: '#FFF8DC',
      },
      {
        id: 'wreath-bow-l',
        tag: 'path',
        attrs: { d: 'M 48 22 C 32 8, 22 20, 34 28 Z' },
        fill: '#D9383A',
      },
      {
        id: 'wreath-bow-r',
        tag: 'path',
        attrs: { d: 'M 52 22 C 68 8, 78 20, 66 28 Z' },
        fill: '#D9383A',
      },
      {
        id: 'wreath-dot-1',
        tag: 'circle',
        attrs: { cx: 26, cy: 52, r: 6 },
        fill: '#FFD166',
      },
      {
        id: 'wreath-dot-2',
        tag: 'circle',
        attrs: { cx: 74, cy: 52, r: 6 },
        fill: '#FF4D6D',
      },
      {
        id: 'wreath-dot-3',
        tag: 'circle',
        attrs: { cx: 50, cy: 76, r: 6 },
        fill: '#FFD166',
      },
    ],
  },
  {
    id: 'candy-cane',
    name: 'Candy Cane',
    defaultSize: 72,
    brushStrokes: [],
    parts: [
      {
        id: 'cane-base',
        tag: 'path',
        attrs: {
          d: 'M 56 88 L 44 88 L 44 36 C 44 16, 74 16, 74 36 L 62 36 C 62 28, 56 28, 56 36 Z',
        },
        fill: '#FFFFFF',
      },
      {
        id: 'cane-stripe-1',
        tag: 'rect',
        attrs: { x: 44, y: 72, width: 12, height: 9 },
        fill: '#D9383A',
      },
      {
        id: 'cane-stripe-2',
        tag: 'rect',
        attrs: { x: 44, y: 54, width: 12, height: 9 },
        fill: '#D9383A',
      },
      {
        id: 'cane-stripe-3',
        tag: 'rect',
        attrs: { x: 44, y: 36, width: 12, height: 9 },
        fill: '#D9383A',
      },
      {
        id: 'cane-stripe-4',
        tag: 'rect',
        attrs: { x: 62, y: 26, width: 12, height: 9 },
        fill: '#D9383A',
      },
    ],
  },
  {
    id: 'star',
    name: 'Star',
    defaultSize: 70,
    brushStrokes: [],
    parts: [
      {
        id: 'star-outer',
        tag: 'polygon',
        attrs: { points: '50,10 61,36 89,38 67,56 74,84 50,69 26,84 33,56 11,38 39,36' },
        fill: '#FFD166',
      },
      {
        id: 'star-inner',
        tag: 'polygon',
        attrs: { points: '50,26 56,41 72,42 60,52 64,68 50,59 36,68 40,52 28,42 44,41' },
        fill: '#FFF8DC',
      },
    ],
  },
];
