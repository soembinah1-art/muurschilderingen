import type { ImageMetadata } from 'astro';
import babykamer from '../assets/murals/babykamer.webp';
import bloemenwinkel from '../assets/murals/bloemenwinkel.webp';
import cocktailbar from '../assets/murals/cocktailbar.webp';
import eetcafe from '../assets/murals/eetcafe.webp';
import eetkamer from '../assets/murals/eetkamer.webp';
import hengelsportzaak from '../assets/murals/hengelsportzaak.webp';
import kaaswinkel from '../assets/murals/kaaswinkel.webp';
import kinderdagverblijf from '../assets/murals/kinderdagverblijf.webp';
import koffiebar from '../assets/murals/koffiebar.webp';
import leeshoek from '../assets/murals/leeshoek.webp';
import lounge from '../assets/murals/lounge.webp';
import restaurant from '../assets/murals/restaurant.webp';
import surfwinkel from '../assets/murals/surfwinkel.webp';

export interface Mural {
	image: ImageMetadata;
	/** The kind of space, shown as the caption title. */
	space: string;
	/** What is painted on the wall. */
	design: string;
	alt: string;
}

const m = {
	bloemenwinkel: {
		image: bloemenwinkel,
		space: 'Bloemenwinkel',
		design: 'Bloembladen in uitgelopen inkt',
		alt: 'Lichte muur met rijen gele bloembladen die uitlopen in rood en bruin, achter vazen met snijbloemen.',
	},
	hengelsportzaak: {
		image: hengelsportzaak,
		space: 'Hengelsportzaak',
		design: 'Riet aan de waterkant',
		alt: 'Zachtgroene muur met riet en water in donkere penseelstreken, tussen hengels, molens en schepnetten.',
	},
	surfwinkel: {
		image: surfwinkel,
		space: 'Surfwinkel',
		design: 'Surfers in zwarte verf',
		alt: 'Zandgele muur met zwarte figuren die rekken, opdrukken en staan, boven een leren bank en naast een rij surfplanken.',
	},
	lounge: {
		image: lounge,
		space: 'Lounge',
		design: 'Tijgerstrepen van vloer tot plafond',
		alt: 'Oranje muur met donkere tijgerstrepen, achter een roodfluwelen chaise longue en een brandende lamp.',
	},
	kaaswinkel: {
		image: kaaswinkel,
		space: 'Kaaswinkel',
		design: 'Weiland en wolken, doorgeschilderd op het plafond',
		alt: 'Kaaswinkel met groene heuvels en witte wolken op de muren en een blauw plafond, boven planken vol kazen.',
	},
	koffiebar: {
		image: koffiebar,
		space: 'Koffiebar',
		design: 'Lijntekening op terracotta',
		alt: 'Terracotta muur met getekende stervormen en gebogen patronen, achter een espressomachine.',
	},
	cocktailbar: {
		image: cocktailbar,
		space: 'Cocktailbar',
		design: 'Dansende figuren in grove streken',
		alt: 'Warm verlichte muur met grote dansende figuren in zwarte verf, met silhouetten van gasten ervoor.',
	},
	kinderdagverblijf: {
		image: kinderdagverblijf,
		space: 'Kinderdagverblijf',
		design: 'Vrolijke spetters met armen en benen',
		alt: 'Lichtblauwe muur met oranje, groene, blauwe, gele en paarse spettervormen boven een speelhoek.',
	},
	babykamer: {
		image: babykamer,
		space: 'Babykamer',
		design: 'Appelboom achter een groen hek',
		alt: 'Babykamer met een grote appelboom tegen een blauwe lucht, boven een groen houten hek.',
	},
	eetkamer: {
		image: eetkamer,
		space: 'Eetkamer',
		design: 'Akkers en heuvels',
		alt: 'Eetkamer met geschilderde gele akkers, groene heuvels en wolken rond een houten tafel met zonnebloemen.',
	},
	leeshoek: {
		image: leeshoek,
		space: 'Leeshoek',
		design: 'Springend paard in uitgeknipte vormen',
		alt: 'Donkerrode muur met een springend paard, sterren, takken en harten in koraalrood, achter een houten bank.',
	},
	eetcafe: {
		image: eetcafe,
		space: 'Eetcafé',
		design: 'Planten en een spiraal op roze',
		alt: 'Roze muur met donkergroene plantvormen en een olijfgroene spiraal, boven een donkerrode lambrisering.',
	},
	restaurant: {
		image: restaurant,
		space: 'Restaurant',
		design: 'Radijzen en tomaten in waterige verf',
		alt: 'Beige muur met grote radijzen en trostomaten in waterverfstijl, boven rode tafels met kaarsen.',
	},
} satisfies Record<string, Mural>;

/** Gallery rows. Images in a row share one height and are never cropped. */
export const rows: Mural[][] = [
	[m.koffiebar, m.kinderdagverblijf],
	[m.surfwinkel, m.lounge, m.kaaswinkel],
	[m.hengelsportzaak, m.bloemenwinkel],
	[m.cocktailbar, m.babykamer],
	[m.eetkamer, m.leeshoek, m.eetcafe, m.restaurant],
];

/** Homepage opener: each mural brings the colour of its own wall. */
export const swatches: { mural: Mural; paint: string; ink: string; position?: string }[] = [
	{ mural: m.bloemenwinkel, paint: '#f6cf12', ink: '#2b0c14', position: '40% 0%' },
	{ mural: m.koffiebar, paint: '#a33d1f', ink: '#ffffff', position: '60% 50%' },
	{ mural: m.hengelsportzaak, paint: '#b4c296', ink: '#10211a', position: '58% 50%' },
	{ mural: m.leeshoek, paint: '#7d0d2a', ink: '#ffdcd4', position: '50% 30%' },
	{ mural: m.kaaswinkel, paint: '#6fb0dc', ink: '#06202f', position: '50% 40%' },
	{ mural: m.eetcafe, paint: '#d79a8e', ink: '#2b0c14', position: '50% 20%' },
	{ mural: m.kinderdagverblijf, paint: '#cfe3f1', ink: '#4a1560', position: '55% 30%' },
];

/** Examples for one painted wall and for a design that surrounds you. */
export const scope = { wall: m.cocktailbar as Mural, room: m.kaaswinkel as Mural };

export const surfwinkelMural: Mural = m.surfwinkel;
export const shareImage = hengelsportzaak;
