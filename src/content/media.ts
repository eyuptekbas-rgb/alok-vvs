/**
 * Image registry. Every photo is a real photograph — no AI-generated images.
 *
 * Current photos are free-licensed stock photos (Unsplash License: free for
 * commercial use, no purchase). They are placeholders that should be replaced
 * with the owner's own photos of Alok VVS work when available.
 * Source files are fetched and resized by `npm run images`.
 */
export interface MediaItem {
  src: string;
  width: number;
  height: number;
  alt: string;
  credit: { photographer: string; sourceUrl: string; license: "Unsplash License" | "Ejerens eget foto" };
  /** Unsplash image base URL used by scripts/optimize-images.mjs */
  origin?: string;
}

export const media = {
  hero: {
    src: "/images/vvs-montoer-under-vask.jpg",
    width: 2000,
    height: 1500,
    alt: "VVS-montør spænder et afløbsrør fast under en køkkenvask",
    credit: { photographer: "Timur Shakerzianov", sourceUrl: "https://unsplash.com/photos/c314Gh8dXAo", license: "Unsplash License" },
    origin: "https://images.unsplash.com/photo-1676210134188-4c05dd172f89",
  },
  bathroom: {
    src: "/images/badevaerelse-natursten.jpg",
    width: 1400,
    height: 2100,
    alt: "Moderne badeværelse med natursten, træskab og walk-in bruser",
    credit: { photographer: "Peter Muniz", sourceUrl: "https://unsplash.com/photos/9OKuf13OidA", license: "Unsplash License" },
    origin: "https://images.unsplash.com/photo-1763485956310-55f3c0e822d5",
  },
  heatPump: {
    src: "/images/varmepumpe-parcelhus.jpg",
    width: 2000,
    height: 1333,
    alt: "Udendørs luft-til-vand varmepumpe ved et hvidt parcelhus",
    credit: { photographer: "alpha innotec", sourceUrl: "https://unsplash.com/photos/kblddocwPa0", license: "Unsplash License" },
    origin: "https://images.unsplash.com/photo-1776860155275-eee24bfb1dee",
  },
  heatingRoom: {
    src: "/images/varmecentral-roer.jpg",
    width: 2000,
    height: 1330,
    alt: "Varmecentral med isolerede rør, ventiler, manometre og cirkulationspumpe",
    credit: { photographer: "Immo Wegmann", sourceUrl: "https://unsplash.com/photos/U0jpGKtMtWE", license: "Unsplash License" },
    origin: "https://images.unsplash.com/photo-1650551182991-b07558247564",
  },
  thermostat: {
    src: "/images/termostat-vaeg.jpg",
    width: 2000,
    height: 1333,
    alt: "Digital rumtermostat monteret på en lys væg",
    credit: { photographer: "Erik Mclean", sourceUrl: "https://unsplash.com/photos/fSLI8RdCdyk", license: "Unsplash License" },
    origin: "https://images.unsplash.com/photo-1619140099965-06d74aaf51fa",
  },
  faucet: {
    src: "/images/vandhane-koekken.jpg",
    width: 1400,
    height: 2100,
    alt: "Vand løber fra en blank køkkenarmatur ned i et glas",
    credit: { photographer: "Jacek Dylag", sourceUrl: "https://unsplash.com/photos/Vve7XkiUq_Y", license: "Unsplash License" },
    origin: "https://images.unsplash.com/photo-1542013936693-884638332954",
  },
  repair: {
    src: "/images/reparation-afloeb.jpg",
    width: 2000,
    height: 1500,
    alt: "Håndværker reparerer et afløb under en vask",
    credit: { photographer: "Timur Shakerzianov", sourceUrl: "https://unsplash.com/photos/kxuz4YrLxSc", license: "Unsplash License" },
    origin: "https://images.unsplash.com/photo-1676210134190-3f2c0d5cf58d",
  },
  bathroomWork: {
    src: "/images/montoer-badevaerelse.jpg",
    width: 2000,
    height: 1333,
    alt: "VVS-montør i arbejdstøj arbejder på rørinstallation i et badeværelse",
    credit: { photographer: "bhagya laxmi", sourceUrl: "https://unsplash.com/photos/jaP5ClBdIyU", license: "Unsplash License" },
    origin: "https://images.unsplash.com/photo-1749532125405-70950966b0e5",
  },
} satisfies Record<string, MediaItem>;

export type MediaKey = keyof typeof media;
