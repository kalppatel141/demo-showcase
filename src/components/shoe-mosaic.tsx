import { Image, type ImageSource } from 'expo-image';
import { useWindowDimensions, View, type ViewStyle } from 'react-native';

const CARD = 128;
const GAP = 8;

const highTop = require('@/assets/images/shoes/shoe-hightop.png') as ImageSource;
const tanDunk = require('@/assets/images/shoes/shoe-tan-dunk.png') as ImageSource;
const blueStripe = require('@/assets/images/shoes/shoe-blue-stripe.png') as ImageSource;
const sage = require('@/assets/images/shoes/shoe-sage.png') as ImageSource;
const navy = require('@/assets/images/shoes/shoe-navy.png') as ImageSource;
const grey = require('@/assets/images/shoes/shoe-grey.png') as ImageSource;

type ShoeBox = Pick<ViewStyle, 'left' | 'top' | 'width' | 'height'>;

type ShoeTile = {
  source: ImageSource;
  box?: ShoeBox;
};

const highTopBox: ShoeBox = { left: '8.48%', top: '20.37%', width: '83.64%', height: '59.26%' };
const tanDunkBox: ShoeBox = { left: '2.33%', top: '6.1%', width: '95.35%', height: '100%' };
const blueStripeBox: ShoeBox = { left: '4.82%', top: '17.79%', width: '90.36%', height: '64.41%' };
const sageBox: ShoeBox = { left: '0%', top: '5.49%', width: '100%', height: '104.88%' };
const greyBox: ShoeBox = { left: '-24.5%', top: '-40.4%', width: '149.01%', height: '144.93%' };

const ROWS: { offset: number; tiles: ShoeTile[] }[] = [
  {
    offset: 0.5,
    tiles: [
      { source: highTop, box: highTopBox },
      { source: tanDunk, box: tanDunkBox },
      { source: blueStripe, box: blueStripeBox },
      { source: sage, box: sageBox },
    ],
  },
  {
    offset: -5.5,
    tiles: [
      { source: navy },
      { source: tanDunk, box: tanDunkBox },
      { source: navy },
      { source: grey, box: greyBox },
      { source: navy },
    ],
  },
  {
    offset: 36.5,
    tiles: [
      { source: blueStripe, box: blueStripeBox },
      { source: sage, box: sageBox },
      { source: grey, box: greyBox },
      { source: highTop, box: highTopBox },
      { source: navy },
    ],
  },
];

function ShoeCard({ tile }: { tile: ShoeTile }) {
  return (
    <View className="h-32 w-32 overflow-hidden rounded-xl bg-drops-line">
      <Image
        source={tile.source}
        contentFit={tile.box ? 'fill' : 'cover'}
        className={tile.box ? 'absolute' : 'absolute inset-0'}
        style={tile.box}
      />
    </View>
  );
}

function ShoeRow({ tiles, offset }: { tiles: ShoeTile[]; offset: number }) {
  const { width } = useWindowDimensions();
  const rowWidth = tiles.length * CARD + (tiles.length - 1) * GAP;
  const left = width / 2 + offset - rowWidth / 2;

  return (
    <View className="h-32">
      <View
        className={`absolute top-0 flex-row gap-2 ${offset > 0 ? 'animate-drift-right' : 'animate-drift-left'}`}
        style={{ left: `${left}px`, width: rowWidth }}>
        {tiles.map((tile, index) => (
          <ShoeCard key={index} tile={tile} />
        ))}
      </View>
    </View>
  );
}

export function ShoeMosaic() {
  return (
    <View pointerEvents="none" className="gap-2">
      {ROWS.map((row) => (
        <ShoeRow key={row.offset} tiles={row.tiles} offset={row.offset} />
      ))}
    </View>
  );
}
