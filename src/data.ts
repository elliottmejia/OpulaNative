import { Product, LiveVideo, OnDemandVideo, Brand, Campaign, Exclusive, Event, User, BrandMetric, SystemMetric, Message, BrandSection } from './types';

export const mockAvatars = [
  { id: 'avatar-01', name: 'Alice', src: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop' },
  { id: 'avatar-02', name: 'Mad Hatter', src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop' },
  { id: 'avatar-03', name: 'Cheshire Cat', src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop' },
  { id: 'avatar-04', name: 'Sherlock', src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop' },
  { id: 'avatar-05', name: 'Gatsby', src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150&auto=format&fit=crop' },
  { id: 'avatar-06', name: 'Dorothy', src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop' },
];

export const mockLuxuryBrands = ['Gucci', 'Prada', 'Cartier', 'Hermès', 'Rolex', 'Burberry', 'Mont Blanc', 'Tiffany', 'Bulgari', 'Louis Vuitton', 'Chanel', 'Dior', 'Belantina', 'Patek Philippe', 'La Mer', 'Goldman Sachs', 'Ritz-Carlton', 'White Desert'];

// Tradecraft/Gentleman Spy image assets
export const tradecraftImages = {
  carouselTradecraft: require('../assets/images/brands/tradecraft/01_carousel_tradecraft.png'),
  heroMoviePoster: require('../assets/images/brands/tradecraft/02_hero_movie_poster.png'),
  charlieNamingCard: require('../assets/images/brands/tradecraft/03_charlie_naming_card.png'),
  roryNamingCard: require('../assets/images/brands/tradecraft/04_rory_naming_card.png'),
  tradecraftOnset: require('../assets/images/brands/tradecraft/05_tradecraft_onset.png'),
  charlieMovieStill: require('../assets/images/brands/tradecraft/06_charlie_movie_still.png'),
  behindTheScenes: require('../assets/images/brands/tradecraft/07_behind_the_scenes.png'),
  charlieInCar: require('../assets/images/brands/tradecraft/08_charlie_in_car.png'),
  tradecraftAdActor: require('../assets/images/brands/tradecraft/09_tradecraft_ad_actor.png'),
  roryTradecraft: require('../assets/images/brands/tradecraft/10_rory_tradecraft.png'),
  tradecraftOpenBox: require('../assets/images/brands/tradecraft/11_tradecraft_open_box.png'),
};

// Gentleman Spy brand page sections
const gentlemanSpySections: BrandSection[] = [
  { type: 'header', title: 'About The Movie' },
  { 
    type: 'image', 
    localImage: tradecraftImages.charlieNamingCard,
    caption: 'Charlie - International Man of Mystery'
  },
  { 
    type: 'image', 
    localImage: tradecraftImages.roryNamingCard,
    caption: 'Rory - The Love Interest'
  },
  { 
    type: 'image', 
    localImage: tradecraftImages.tradecraftOnset,
    caption: 'Tradecraft - The Signature Scent'
  },
  { 
    type: 'image', 
    localImage: tradecraftImages.charlieMovieStill,
    caption: 'Charlie in Action'
  },
  { type: 'header', title: 'In Theaters Soon', subtitle: 'Exclusive Content Available Now Only On Opula' },
  { 
    type: 'image', 
    localImage: tradecraftImages.behindTheScenes,
    caption: 'Behind The Scenes'
  },
  { type: 'header', title: 'Now Available Exclusively On Opula', subtitle: 'Tradecraft Limited Edition Collector\'s Cologne for men, as featured in "Gentleman Spy"' },
  { 
    type: 'image', 
    localImage: tradecraftImages.charlieInCar,
    caption: 'Charlie with his beloved Tradecraft in his sportscar'
  },
  { 
    type: 'image', 
    localImage: tradecraftImages.tradecraftAdActor,
    caption: 'Charlie with Tradecraft'
  },
  { 
    type: 'image', 
    localImage: tradecraftImages.roryTradecraft,
    caption: 'Rory falls in love with Tradecraft'
  },
  { 
    type: 'image', 
    localImage: tradecraftImages.tradecraftOpenBox,
    caption: 'Tradecraft Limited Edition Collector\'s Cologne'
  },
  { type: 'product-cta' },
];

export const mockBrands: Brand[] = [
  { 
    id: 'brand-gentleman-spy', 
    name: 'Gentleman Spy', 
    logo: '',
    localHeroImage: tradecraftImages.heroMoviePoster,
    description: 'Romantic Spy Comedy - Coming Soon to Theaters',
    sections: gentlemanSpySections,
    featuredProductId: 'prod-tradecraft',
  },
  { 
    id: 'brand-tradecraft', 
    name: 'Tradecraft', 
    logo: '',
    localLogo: tradecraftImages.carouselTradecraft,
    redirectToBrand: 'brand-gentleman-spy', // Tradecraft redirects to Gentleman Spy page
    description: 'Limited Edition Collector\'s Cologne for men, as featured in the movie "Gentleman Spy".',
  },
  { id: 'brand-foreign-court', name: 'Foreign Court', logo: '' },
  { id: 'brand-chanel', name: 'Chanel', logo: 'https://logo.clearbit.com/chanel.com', disabled: true },
  { id: 'brand-rolex', name: 'Rolex', logo: 'https://logo.clearbit.com/rolex.com', disabled: true },
  { id: 'brand-ap', name: 'Audemars Piguet', logo: 'https://logo.clearbit.com/audemarspiguet.com', disabled: true },
  { id: 'brand-belantina', name: 'Belantina', logo: 'https://logo.clearbit.com/belantina.com', disabled: true },
  { id: 'brand-montblanc', name: 'Mont Blanc', logo: 'https://logo.clearbit.com/montblanc.com', disabled: true },
  { id: 'brand-armani', name: 'Armani', logo: 'https://logo.clearbit.com/armani.com', disabled: true },
  { id: 'brand-hermes', name: 'Hermès', logo: 'https://logo.clearbit.com/hermes.com', disabled: true },
  { id: 'brand-burberry', name: 'Burberry', logo: 'https://logo.clearbit.com/burberry.com', disabled: true },
  { id: 'brand-dior', name: 'Dior', logo: 'https://logo.clearbit.com/dior.com', disabled: true },
  { id: 'brand-fendi', name: 'Fendi', logo: 'https://logo.clearbit.com/fendi.com', disabled: true },
  { id: 'brand-gucci', name: 'Gucci', logo: 'https://logo.clearbit.com/gucci.com', disabled: true },
  { id: 'brand-lv', name: 'Louis Vuitton', logo: 'https://logo.clearbit.com/louisvuitton.com', disabled: true },
  { id: 'brand-sf', name: 'Salvatore Ferragamo', logo: 'https://logo.clearbit.com/ferragamo.com', disabled: true },
  { id: 'brand-fs', name: 'Four Seasons', logo: 'https://logo.clearbit.com/fourseasons.com', disabled: true },
  { id: 'brand-aman', name: 'Aman', logo: 'https://logo.clearbit.com/aman.com', disabled: true },
  { id: 'brand-seabourn', name: 'Seabourn', logo: 'https://logo.clearbit.com/seabourn.com', disabled: true },
  { id: 'brand-bulgari', name: 'Bulgari', logo: 'https://logo.clearbit.com/bulgari.com', disabled: true },
  { id: 'brand-cartier', name: 'Cartier', logo: 'https://logo.clearbit.com/cartier.com', disabled: true },
  { id: 'brand-graff', name: 'Graff', logo: 'https://logo.clearbit.com/graff.com', disabled: true },
  { id: 'brand-hw', name: 'Harry Winston', logo: 'https://logo.clearbit.com/harrywinston.com', disabled: true },
  { id: 'brand-dom', name: 'Dom Pérignon', logo: 'https://logo.clearbit.com/domperignon.com', disabled: true },
  { id: 'brand-macallan', name: 'Macallan', logo: 'https://logo.clearbit.com/themacallan.com', disabled: true },
  { id: 'brand-lambo', name: 'Lamborghini', logo: 'https://logo.clearbit.com/lamborghini.com', disabled: true },
  { id: 'brand-rr', name: 'Rolls-Royce', logo: 'https://logo.clearbit.com/rolls-roycemotorcars.com', disabled: true },
  { id: 'brand-laduree', name: 'Ladurée', logo: 'https://logo.clearbit.com/laduree.fr', disabled: true },
  { id: 'brand-davidoff', name: 'Davidoff', logo: 'https://logo.clearbit.com/davidoff.com', disabled: true },
  { id: 'brand-kaws', name: 'KAWS', logo: 'https://logo.clearbit.com/kawsone.com', disabled: true },
  { id: 'brand-orient', name: 'Orient Express', logo: 'https://logo.clearbit.com/orient-express.com', disabled: true },
  { id: 'brand-sothebys', name: "Sotheby's", logo: 'https://logo.clearbit.com/sothebysrealty.com', disabled: true },
  { id: 'brand-jpm', name: 'JP Morgan', logo: 'https://logo.clearbit.com/jpmorgan.com', disabled: true },
  { id: 'brand-opula', name: 'Opula Connect', logo: 'https://logo.clearbit.com/google.com', disabled: true },
  { id: 'brand-bo', name: 'Bang & Olufsen', logo: 'https://logo.clearbit.com/bang-olufsen.com', disabled: true },
  { id: 'brand-leica', name: 'Leica', logo: 'https://logo.clearbit.com/leica-camera.com', disabled: true },
  { id: 'brand-vistajet', name: 'VistaJet', logo: 'https://logo.clearbit.com/vistajet.com', disabled: true },
  { id: 'brand-equinox', name: 'Equinox', logo: 'https://logo.clearbit.com/equinox.com', disabled: true },
  { id: 'brand-virgin', name: 'Virgin Galactic', logo: 'https://logo.clearbit.com/virgingalactic.com', disabled: true },
  { id: 'brand-patek', name: 'Patek Philippe', logo: 'https://logo.clearbit.com/patek.com', disabled: true },
  { id: 'brand-lamer', name: 'La Mer', logo: 'https://logo.clearbit.com/cremedelamer.com', disabled: true },
  { id: 'brand-ritz', name: 'Ritz-Carlton Yacht', logo: 'https://logo.clearbit.com/ritzcarlton.com', disabled: true },
  { id: 'brand-sevenstars', name: 'Seven Stars', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/JR_Kyushu_Seven_Stars_Emblem.svg/1200px-JR_Kyushu_Seven_Stars_Emblem.svg.png', disabled: true },
  { id: 'brand-knightfrank', name: 'Knight Frank', logo: 'https://logo.clearbit.com/knightfrank.com', disabled: true },
  { id: 'brand-gs', name: 'Goldman Sachs', logo: 'https://logo.clearbit.com/goldmansachs.com', disabled: true },
  { id: 'brand-blacklane', name: 'Blacklane', logo: 'https://logo.clearbit.com/blacklane.com', disabled: true },
  { id: 'brand-lanserhof', name: 'Lanserhof', logo: 'https://logo.clearbit.com/lanserhof.com', disabled: true },
  { id: 'brand-whitedesert', name: 'White Desert', logo: 'https://logo.clearbit.com/white-desert.com', disabled: true },
  { id: 'brand-medicom', name: 'Medicom Toy', logo: 'https://logo.clearbit.com/medicomtoy.co.jp', disabled: true },
  { id: 'brand-british-airways', name: 'British Airways', logo: 'https://logo.clearbit.com/britishairways.com', disabled: true },
  { id: 'brand-lancome', name: 'Lancome', logo: 'https://logo.clearbit.com/lancome.com', disabled: true },
  { id: 'brand-loreal', name: "L'Oréal", logo: 'https://logo.clearbit.com/loreal.com', disabled: true },
  { id: 'brand-estee-lauder', name: 'Estée Lauder', logo: 'https://logo.clearbit.com/esteelauder.com', disabled: true },
  { id: 'brand-effy-luxe', name: 'Effy Luxe', logo: '', disabled: true },
  { id: 'brand-silversea', name: 'Silversea', logo: 'https://logo.clearbit.com/silversea.com', disabled: true },
  { id: 'brand-regent-seven-seas', name: 'Regent Seven Seas', logo: 'https://logo.clearbit.com/rssc.com', disabled: true },
  { id: 'brand-carlton-st-moritz', name: 'Carlton St. Moritz', logo: '', disabled: true },
  { id: 'brand-hotel-de-paris', name: 'Hotel de Paris', logo: '', disabled: true },
  { id: 'brand-iyc', name: 'IYC', logo: 'https://logo.clearbit.com/iyc.com', disabled: true },
];

export const mockProducts: Product[] = [
  // Featured - Tradecraft
  { 
    id: 'prod-tradecraft', 
    name: 'Tradecraft Limited Edition Cologne', 
    brand: 'Tradecraft', 
    price: 295, 
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop', 
    description: 'Limited Edition Collector\'s Cologne for men, as featured in the movie "Gentleman Spy".', 
    category: 'Beauty' 
  },
  
  // Beauty
  { id: 'prod-001', name: 'N°5 Eau de Parfum', brand: 'Chanel', price: 125, image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop', description: 'The iconic fragrance.', category: 'Beauty' },
  { id: 'prod-beauty-2', name: 'Crème de la Mer', brand: 'La Mer', price: 380, image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop', description: 'The legendary moisturizing cream that heals dryness.', category: 'Beauty' },
  
  // Watches
  { id: 'prod-002', name: 'Submariner Date', brand: 'Rolex', price: 14450, image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=800&auto=format&fit=crop', description: 'The reference among divers\' watches.', category: 'Watches' },
  { id: 'prod-004', name: 'Oyster Perpetual', brand: 'Rolex', price: 6100, image: 'https://images.unsplash.com/photo-1620625515032-6ed0c1790c75?q=80&w=800&auto=format&fit=crop', description: 'The quintessential Oyster.', category: 'Watches' },
  { id: 'prod-watch-3', name: 'Royal Oak Selfwinding', brand: 'Audemars Piguet', price: 55000, image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?q=80&w=800&auto=format&fit=crop', description: 'Stainless steel case, glareproofed sapphire crystal and caseback.', category: 'Watches' },
  { id: 'prod-montblanc-1', name: 'Meisterstück Gold-Coated Classique', brand: 'Mont Blanc', price: 480, image: 'https://images.unsplash.com/photo-1565538420870-da08ff96a207?q=80&w=800&auto=format&fit=crop', description: 'A design that writes history.', category: 'Watches' },

  // Fashion
  { id: 'prod-003', name: 'Classic Flap Bag', brand: 'Chanel', price: 8800, image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&auto=format&fit=crop', description: 'A timeless fashion accessory.', category: 'Fashion' },
  { id: 'prod-006', name: 'Birkin 25 Bag', brand: 'Hermès', price: 24000, image: 'https://images.unsplash.com/photo-1598532163293-84586e6391e8?q=80&w=800&auto=format&fit=crop', description: 'The ultimate status symbol.', category: 'Fashion' },
  { id: 'prod-armani-1', name: 'Giorgio Armani Made to Measure', brand: 'Armani', price: 5000, image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=800&auto=format&fit=crop', description: 'Impeccable tailoring personalized to your unique measurements.', category: 'Fashion' },
  { id: 'prod-burberry-1', name: 'The Kensington Trench Coat', brand: 'Burberry', price: 2590, image: 'https://images.unsplash.com/photo-1544261134-e52847599d08?q=80&w=800&auto=format&fit=crop', description: 'The quintessential British coat.', category: 'Fashion' },
  { id: 'prod-dior-1', name: 'Medium Lady Dior Bag', brand: 'Dior', price: 6500, image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=800&auto=format&fit=crop', description: 'Cannage lambskin with gold-finish metal charms.', category: 'Fashion' },
  { id: 'prod-fendi-1', name: 'Peekaboo ISeeU Medium', brand: 'Fendi', price: 5400, image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=800&auto=format&fit=crop', description: 'Black leather bag with customizable interior.', category: 'Fashion' },
  { id: 'prod-gucci-1', name: 'Jackie 1961 Small Shoulder Bag', brand: 'Gucci', price: 2950, image: 'https://images.unsplash.com/photo-1559563458-527698bf5295?q=80&w=800&auto=format&fit=crop', description: 'A signature shape brought back from the archives.', category: 'Fashion' },
  { id: 'prod-lv-1', name: 'Keepall Bandoulière 55', brand: 'Louis Vuitton', price: 2100, image: 'https://images.unsplash.com/photo-1582582621311-0a31cf31f342?q=80&w=800&auto=format&fit=crop', description: 'The icon of modern travel in Monogram Eclipse canvas.', category: 'Fashion' },
  { id: 'prod-sf-1', name: 'Wanda Top Handle Bag', brand: 'Salvatore Ferragamo', price: 2500, image: 'https://images.unsplash.com/photo-1543163521-fbf151023d8c?q=80&w=800&auto=format&fit=crop', description: 'Geometric lines with a futuristic edge.', category: 'Fashion' },
  { id: 'prod-hermes-scarf', name: 'Hermès Silk Scarf', brand: 'Hermès', price: 495, image: 'https://images.unsplash.com/photo-1525562723836-dca67a71d5f1?q=80&w=800&auto=format&fit=crop', description: 'Hand-rolled silk twill scarf (90 x 90 cm).', category: 'Fashion' },

  // Accessories
  { id: 'prod-acc-1', name: 'Oversized Geometric Sunglasses', brand: 'Gucci', price: 520, image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=800&auto=format&fit=crop', description: 'Statement eyewear.', category: 'Accessories' },
  { id: 'prod-acc-2', name: 'Check Cashmere Scarf', brand: 'Burberry', price: 550, image: 'https://images.unsplash.com/photo-1584030373081-f37b7bb4fa9e?q=80&w=800&auto=format&fit=crop', description: 'The classic Scottish-woven cashmere scarf.', category: 'Accessories' },

  // Jewelry
  { id: 'prod-bulgari-1', name: 'Serpenti Viper Necklace', brand: 'Bulgari', price: 82000, image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop', description: '18 kt white gold set with pavé diamonds.', category: 'Jewelry' },
  { id: 'prod-cartier-1', name: 'Love Bracelet, Diamond-Paved', brand: 'Cartier', price: 44500, image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop', description: '18K yellow gold, set with 204 brilliant-cut diamonds.', category: 'Jewelry' },
  { id: 'prod-graff-1', name: 'Butterfly Silhouette Diamond Necklace', brand: 'Graff', price: 18000, image: 'https://images.unsplash.com/photo-1599643478518-17488fbbcd75?q=80&w=800&auto=format&fit=crop', description: 'A delicate arrangement of butterflies in white gold and diamonds.', category: 'Jewelry' },
  { id: 'prod-hw-1', name: 'Winston Cluster Diamond Earrings', brand: 'Harry Winston', price: 85000, image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop', description: 'The ultimate expression of diamond brilliance.', category: 'Jewelry' },
  
  // Spirits
  { id: 'prod-dom-1', name: 'Dom Pérignon Vintage 2012', brand: 'Dom Pérignon', price: 280, image: 'https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?q=80&w=800&auto=format&fit=crop', description: 'A vintage of contrast and intensity.', category: 'Spirits' },
  { id: 'prod-macallan-1', name: 'The Macallan 25 Years Old', brand: 'Macallan', price: 2500, image: 'https://images.unsplash.com/photo-1565204746690-59c2164414f6?q=80&w=800&auto=format&fit=crop', description: 'Sherry Oak single malt scotch whisky.', category: 'Spirits' },

  // Confections
  { id: 'prod-conf-1', name: 'Prestige Macaron Gift Box', brand: 'Ladurée', price: 120, image: 'https://images.unsplash.com/photo-1558326567-98ae2405596b?q=80&w=800&auto=format&fit=crop', description: 'Exquisite assortment of French macarons.', category: 'Confections' },
  { id: 'prod-conf-2', name: 'Eugénie Collection', brand: 'Ladurée', price: 65, image: 'https://images.unsplash.com/photo-1582293041079-7814c2f720cd?q=80&w=800&auto=format&fit=crop', description: 'Crunchy chocolate coating, melting heart.', category: 'Confections' },

  // Tobacco
  { id: 'prod-tob-1', name: 'Royal Release Robusto', brand: 'Davidoff', price: 350, image: 'https://images.unsplash.com/photo-1527011046414-4781f1f94f8c?q=80&w=800&auto=format&fit=crop', description: 'A premium, complex smoking experience.', category: 'Tobacco' },
  { id: 'prod-tob-2', name: 'Grand Dome Humidor', brand: 'Davidoff', price: 8500, image: 'https://images.unsplash.com/photo-1625425622137-975979c32585?q=80&w=800&auto=format&fit=crop', description: 'The perfect sanctuary for your cigar collection.', category: 'Tobacco' },

  // Collectables
  { id: 'prod-coll-1', name: 'Holiday Companion Figure', brand: 'KAWS', price: 2800, image: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?q=80&w=800&auto=format&fit=crop', description: 'Limited edition contemporary art toy.', category: 'Collectables' },
  { id: 'prod-coll-2', name: 'Bearbrick 1000% Banksy', brand: 'Medicom Toy', price: 1200, image: 'https://images.unsplash.com/photo-1554188248-986adbb73be0?q=80&w=800&auto=format&fit=crop', description: 'Collectible toy featuring Flower Bomber artwork.', category: 'Collectables' },

  // Hotels & Resorts
  { id: 'prod-007', name: 'Presidential Suite Stay', brand: 'Four Seasons', price: 15000, image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop', description: 'Unparalleled luxury and service.', category: 'Hotels & Resorts' },
  { id: 'prod-aman-1', name: 'Aman Tokyo Stay', brand: 'Aman', price: 2500, image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=800&auto=format&fit=crop', description: 'Urban sanctuary in the Otemachi Tower.', category: 'Hotels & Resorts' },
  
  // Cruises
  { id: 'prod-008', name: '7-Day Caribbean Cruise', brand: 'Seabourn', price: 9500, image: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?q=80&w=800&auto=format&fit=crop', description: 'An intimate, ultra-luxury cruise experience.', category: 'Cruises' },
  { id: 'prod-cruise-2', name: 'Mediterranean Voyage', brand: 'Ritz-Carlton Yacht', price: 12000, image: 'https://images.unsplash.com/photo-1599640845513-5c6315cf2e5c?q=80&w=800&auto=format&fit=crop', description: 'A uniquely personal yachting experience.', category: 'Cruises' },

  // Trains
  { id: 'prod-train-1', name: 'Paris to Venice Grand Suite', brand: 'Orient Express', price: 8500, image: 'https://images.unsplash.com/photo-1474487548417-781cb714c2f0?q=80&w=800&auto=format&fit=crop', description: 'A journey back to the golden age of travel.', category: 'Trains' },
  { id: 'prod-train-2', name: 'Journey Through Kyushu', brand: 'Seven Stars', price: 11000, image: 'https://images.unsplash.com/photo-1536250853072-2cdbc54768e1?q=80&w=800&auto=format&fit=crop', description: 'The ultimate luxury sleeper train in Japan.', category: 'Trains' },

  // Auto
  { id: 'prod-lambo-1', name: 'Lamborghini Revuelto Experience', brand: 'Lamborghini', price: 50000, image: 'https://images.unsplash.com/photo-1544614471-3c9566e87023?q=80&w=800&auto=format&fit=crop', description: 'Exclusive track day and configuration session.', category: 'Auto' },
  { id: 'prod-rr-1', name: 'Rolls-Royce Spectre Commission', brand: 'Rolls-Royce', price: 420000, image: 'https://images.unsplash.com/photo-1631295868223-6073c5f9a1b8?q=80&w=800&auto=format&fit=crop', description: "The world's first ultra-luxury electric super coupe.", category: 'Auto' },

  // Real Estate
  { id: 'prod-re-1', name: 'Modernist Oceanfront Villa', brand: "Sotheby's", price: 12500000, image: 'https://images.unsplash.com/photo-1600596542815-6ad4c727dd2d?q=80&w=800&auto=format&fit=crop', description: 'Architecture by the sea.', category: 'Real Estate' },
  { id: 'prod-re-2', name: 'One Hyde Park Penthouse', brand: 'Knight Frank', price: 65000000, image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop', description: "London's most exclusive address.", category: 'Real Estate' },

  // Finance
  { id: 'prod-fin-1', name: 'Private Wealth Consultation', brand: 'JP Morgan', price: 0, image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=800&auto=format&fit=crop', description: 'Exclusive financial planning services.', category: 'Finance' },
  { id: 'prod-fin-2', name: 'Private Family Office', brand: 'Goldman Sachs', price: 0, image: 'https://images.unsplash.com/photo-1565514020176-dbf2277478d3?q=80&w=800&auto=format&fit=crop', description: 'Bespoke wealth management for high net worth families.', category: 'Finance' },

  // e-Sim
  { id: 'prod-esim-1', name: 'Global Elite Data Plan', brand: 'Opula Connect', price: 500, image: 'https://images.unsplash.com/photo-1512428559087-560fa9604a03?q=80&w=800&auto=format&fit=crop', description: 'Unlimited high-speed data in 190+ countries.', category: 'e-Sim' },
  { id: 'prod-esim-2', name: 'Regional Asia Pacific Data', brand: 'Opula Connect', price: 200, image: 'https://images.unsplash.com/photo-1596742578443-7682ef5251cd?q=80&w=800&auto=format&fit=crop', description: 'High speed connection across all Asian territories.', category: 'e-Sim' },

  // Personal Electronics
  { id: 'prod-elec-1', name: 'Beovision Harmony', brand: 'Bang & Olufsen', price: 18500, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop', description: 'The ultimate cinematic experience with unfolding speakers.', category: 'Personal Electronics' },
  { id: 'prod-leica-1', name: 'M11 Rangefinder Camera', brand: 'Leica', price: 8995, image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800&auto=format&fit=crop', description: 'A legend reinvented. Pure photography.', category: 'Personal Electronics' },

  // Travel Services
  { id: 'prod-trav-1', name: 'Global 7500 Charter', brand: 'VistaJet', price: 15000, image: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?q=80&w=800&auto=format&fit=crop', description: 'Fly anytime, anywhere on the world\'s largest business jet.', category: 'Travel Services' },
  { id: 'prod-trav-2', name: 'Global Chauffeur Service', brand: 'Blacklane', price: 500, image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=800&auto=format&fit=crop', description: 'Reliable, high-quality chauffeur service in 50+ countries.', category: 'Travel Services' },

  // Health & Wellness
  { id: 'prod-health-1', name: 'Personal Training Session', brand: 'Equinox', price: 150, image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=800&auto=format&fit=crop', description: 'One-on-one session with a Tier X coach.', category: 'Health & Wellness' },
  { id: 'prod-health-2', name: 'Lanserhof Cure Classic', brand: 'Lanserhof', price: 4500, image: 'https://images.unsplash.com/photo-1574680096141-1cddd32e04ca?q=80&w=800&auto=format&fit=crop', description: '7-day regeneration program combining modern medicine and naturopathy.', category: 'Health & Wellness' },

  // Experiences
  { id: 'prod-exp-1', name: 'Galactic Ticket', brand: 'Virgin Galactic', price: 450000, image: 'https://images.unsplash.com/photo-1614728853913-1e22ba0e8141?q=80&w=800&auto=format&fit=crop', description: 'A seat on a suborbital spaceflight.', category: 'Experiences' },
  { id: 'prod-exp-2', name: 'Emperors & South Pole', brand: 'White Desert', price: 98000, image: 'https://images.unsplash.com/photo-1516339901601-2e1b87046a96?q=80&w=800&auto=format&fit=crop', description: '8-day luxury adventure to the interior of Antarctica.', category: 'Experiences' },
];

export const mockCampaigns: Campaign[] = [
  // Health & Wellness
  {
    id: 'camp-health', name: 'It\'s Not Fitness. It\'s Life.', brand: 'Equinox',
    thumbnail: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop',
    product: mockProducts.find(p => p.id === 'prod-health-1')!, category: 'Health & Wellness',
    campaignImages: ['https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop'],
    productImages: ['https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=400&auto=format&fit=crop']
  },
  {
    id: 'camp-lanserhof', name: 'The Future of Health', brand: 'Lanserhof',
    thumbnail: 'https://images.unsplash.com/photo-1574680096141-1cddd32e04ca?q=80&w=800&auto=format&fit=crop',
    product: mockProducts.find(p => p.id === 'prod-health-2')!, category: 'Health & Wellness',
    campaignImages: ['https://images.unsplash.com/photo-1574680096141-1cddd32e04ca?q=80&w=800&auto=format&fit=crop'],
    productImages: ['https://images.unsplash.com/photo-1574680096141-1cddd32e04ca?q=80&w=400&auto=format&fit=crop']
  },
  // Beauty
  {
    id: 'camp-chanel', name: 'N°5 - The One That I Want', brand: 'Chanel',
    thumbnail: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop',
    product: mockProducts.find(p => p.id === 'prod-001')!, category: 'Beauty',
    campaignImages: ['https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop'],
    productImages: ['https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=400&auto=format&fit=crop']
  },
  {
    id: 'camp-lamer', name: 'The Healing Power of the Sea', brand: 'La Mer',
    thumbnail: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop',
    product: mockProducts.find(p => p.id === 'prod-beauty-2')!, category: 'Beauty',
    campaignImages: ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop'],
    productImages: ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=400&auto=format&fit=crop']
  },
  // Watches
  {
    id: 'camp-rolex', name: 'Every Rolex Tells A Story', brand: 'Rolex',
    thumbnail: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=800&auto=format&fit=crop',
    product: mockProducts.find(p => p.id === 'prod-002')!, category: 'Watches',
    campaignImages: ['https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=800&auto=format&fit=crop'],
    productImages: ['https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=400&auto=format&fit=crop']
  },
  {
    id: 'camp-ap', name: 'Born in Le Brassus', brand: 'Audemars Piguet',
    thumbnail: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?q=80&w=800&auto=format&fit=crop',
    product: mockProducts.find(p => p.id === 'prod-watch-3')!, category: 'Watches',
    campaignImages: ['https://images.unsplash.com/photo-1612817288484-6f916006741a?q=80&w=800&auto=format&fit=crop'],
    productImages: ['https://images.unsplash.com/photo-1612817288484-6f916006741a?q=80&w=400&auto=format&fit=crop']
  },
  // Fashion
  {
    id: 'camp-gucci-bag', name: 'The Jackie 1961', brand: 'Gucci',
    thumbnail: 'https://images.unsplash.com/photo-1559563458-527698bf5295?q=80&w=800&auto=format&fit=crop',
    product: mockProducts.find(p => p.id === 'prod-gucci-1')!, category: 'Fashion',
    campaignImages: ['https://images.unsplash.com/photo-1559563458-527698bf5295?q=80&w=800&auto=format&fit=crop'],
    productImages: ['https://images.unsplash.com/photo-1559563458-527698bf5295?q=80&w=400&auto=format&fit=crop']
  },
  {
    id: 'camp-burberry-trench', name: 'The Trench Coat', brand: 'Burberry',
    thumbnail: 'https://images.unsplash.com/photo-1544261134-e52847599d08?q=80&w=800&auto=format&fit=crop',
    product: mockProducts.find(p => p.id === 'prod-burberry-1')!, category: 'Fashion',
    campaignImages: ['https://images.unsplash.com/photo-1544261134-e52847599d08?q=80&w=800&auto=format&fit=crop'],
    productImages: ['https://images.unsplash.com/photo-1544261134-e52847599d08?q=80&w=400&auto=format&fit=crop']
  },
  // Jewelry
  {
    id: 'camp-cartier-love', name: 'How Far Would You Go For Love?', brand: 'Cartier',
    thumbnail: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop',
    product: mockProducts.find(p => p.id === 'prod-cartier-1')!, category: 'Jewelry',
    campaignImages: ['https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop'],
    productImages: ['https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=400&auto=format&fit=crop']
  },
  {
    id: 'camp-bulgari-serpenti', name: 'Serpenti Metamorphosis', brand: 'Bulgari',
    thumbnail: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop',
    product: mockProducts.find(p => p.id === 'prod-bulgari-1')!, category: 'Jewelry',
    campaignImages: ['https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop'],
    productImages: ['https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=400&auto=format&fit=crop']
  },
];

export const mockLiveVideos: LiveVideo[] = [
  {
    id: 'v_jfk_live',
    title: 'JFK In-Lounge Entertainment',
    lounge: 'JFK International',
    products: [
      mockProducts.find(p => p.id === 'prod-001')!,
      mockProducts.find(p => p.id === 'prod-002')!,
      mockProducts.find(p => p.id === 'prod-003')!,
      mockProducts.find(p => p.id === 'prod-acc-1')!,
      mockProducts.find(p => p.id === 'prod-dom-1')!,
      mockProducts.find(p => p.id === 'prod-lv-1')!,
      mockProducts.find(p => p.id === 'prod-cartier-1')!,
      mockProducts.find(p => p.id === 'prod-conf-1')!,
    ],
    imageUrl: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=800&auto=format&fit=crop',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'
  },
  {
    id: 'v_lhr_live',
    title: 'Heathrow In-Lounge Entertainment',
    lounge: 'London Heathrow',
    products: [
      mockProducts.find(p => p.id === 'prod-hermes-scarf')!,
      ...mockProducts.slice(6, 10)
    ],
    imageUrl: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=800&auto=format&fit=crop',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4'
  }
];

export const mockOnDemandVideos: OnDemandVideo[] = [
  // Travel Retail Exclusives
  {
    id: 'vod_duty_free',
    title: 'Hand Picked',
    category: 'Travel Retail Exclusives',
    description: 'Your curated collection',
    thumbnail: 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?q=80&w=800&auto=format&fit=crop',
    products: mockProducts.slice(0, 3)
  },
  {
    id: 'vod_airport_lounges',
    title: 'In-Lounge Exclusives',
    category: 'Travel Retail Exclusives',
    description: 'Heathrow',
    thumbnail: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=800&auto=format&fit=crop',
    products: mockProducts.slice(3, 6),
    disabled: true
  },

  // Original Series
  {
    id: 'vod_yachting',
    title: 'Yachting 2.0',
    category: 'Original Series',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBloopers.mp4',
    description: 'Explore the world of luxury yachting and maritime excellence.',
    thumbnail: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?q=80&w=800&auto=format&fit=crop',
    products: mockProducts.filter(p => p.brand === 'Seabourn' || p.category === 'Cruises')
  },
  {
    id: 'vod_steve_mcqueen',
    title: 'Steve McQueen: ICON',
    category: 'Original Series',
    description: 'A tribute to the legendary actor and style icon.',
    thumbnail: 'https://images.unsplash.com/photo-1489824904134-891ab64532f1?q=80&w=800&auto=format&fit=crop',
    products: mockProducts.filter(p => p.category === 'Auto'),
    disabled: true
  },

  // Travel
  {
    id: 'vod_luxury_rail',
    title: 'Luxury Rail',
    category: 'Travel',
    description: 'Experience the golden age of train travel in ultimate luxury.',
    thumbnail: 'https://images.unsplash.com/photo-1474487548417-781cb714c2f0?q=80&w=800&auto=format&fit=crop',
    products: mockProducts.filter(p => p.brand === 'Orient Express' || p.category === 'Trains')
  },
  {
    id: 'vod_celebrity_family_vacation',
    title: 'Celebrity Family Vacation',
    category: 'Travel',
    description: 'Join celebrity families on their most exclusive vacation destinations.',
    thumbnail: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop',
    products: mockProducts.filter(p => p.category === 'Hotels & Resorts'),
    disabled: true
  },

  // Fine Dining
  {
    id: 'vod_dinner_party',
    title: 'Dinner Party',
    category: 'Fine Dining',
    description: 'Intimate gatherings with world-renowned chefs and culinary masters.',
    thumbnail: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800&auto=format&fit=crop',
    products: mockProducts.filter(p => p.category === 'Spirits')
  },

  // Health & Wellness
  {
    id: 'vod_high_tech_beauty',
    title: 'High Tech Beauty',
    category: 'Health & Wellness',
    description: 'The intersection of technology and beauty in modern wellness.',
    thumbnail: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=800&auto=format&fit=crop',
    products: mockProducts.filter(p => p.category === 'Health & Wellness')
  },

  // Lifestyle
  {
    id: 'vod_private_banking',
    title: 'Private Banking: An Insider\'s Guide',
    category: 'Lifestyle',
    description: 'Exclusive insights into the world of private banking and wealth management.',
    thumbnail: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=800&auto=format&fit=crop',
    products: mockProducts.filter(p => p.category === 'Finance')
  },

  // The Arts
  {
    id: 'vod_san_xing_dui',
    title: 'San Xing Dui: An Ancient Art Adventure',
    category: 'The Arts',
    description: 'Discover the mysteries of ancient Chinese art and archaeology.',
    thumbnail: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?q=80&w=800&auto=format&fit=crop',
    products: mockProducts.filter(p => p.category === 'Collectables')
  },

  // Sports
  {
    id: 'vod_lindsey_vonn',
    title: 'Alpine Legend: Lindsey Vonn',
    category: 'Sports',
    description: 'A journey through the career of one of skiing\'s greatest champions.',
    thumbnail: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?q=80&w=800&auto=format&fit=crop',
    products: mockProducts.filter(p => p.brand === 'Rolex' || p.category === 'Watches')
  },
];

export const mockExclusives: Exclusive[] = [
  { id: 'ex-1', name: 'Vintage 1967 Ferrari 275 GTB/4', image: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?q=80&w=800&auto=format&fit=crop', priceDisplay: 'Request Offer', provenance: 'One of only 330 examples built.', disabled: true },
  { id: 'ex-2', name: 'The "Pink Star" Diamond', image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop', price: 71200000, priceDisplay: '$71.2 Million', provenance: 'The largest Internally Flawless, Fancy Vivid Pink diamond.', disabled: true },
  { id: 'ex-3', name: 'Original "Mona Lisa" Study by da Vinci', image: 'https://images.unsplash.com/photo-1599643477877-53994a69daeb?q=80&w=800&auto=format&fit=crop', priceDisplay: 'Request Offer', provenance: 'A recently discovered charcoal study.', disabled: true },
  { id: 'ex-4', name: 'Patek Philippe Grandmaster Chime Ref. 6300A-010', image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=800&auto=format&fit=crop', price: 31000000, priceDisplay: '$31 Million', provenance: 'The most complicated Patek Philippe wristwatch ever made.', disabled: true },
];

export const mockEvents: Event[] = [
  { id: 'event-1', name: 'Formula One VIP: Monaco Grand Prix', date: 'May 26-29, 2026', location: 'Monte Carlo, Monaco', description: 'Experience the pinnacle of motorsport from an exclusive yacht.', inclusions: ['Yacht Access', 'Gourmet Catering', 'Driver Meet & Greet'], image: 'https://images.unsplash.com/photo-1533561390917-4d1e44015523?q=80&w=800&auto=format&fit=crop', disabled: true },
  { id: 'event-2', name: 'Paris Fashion Week Haute Couture', date: 'July 3-6, 2026', location: 'Paris, France', description: 'Front-row seats to the world\'s most exclusive fashion shows.', inclusions: ['Front Row Access', 'Backstage Tours', 'Designer Parties'], image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop', disabled: true },
  { id: 'event-3', name: 'The Academy Awards Governor\'s Ball', date: 'March 12, 2026', location: 'Los Angeles, USA', description: 'Mingle with Hollywood elite after the awards ceremony.', inclusions: ['Red Carpet Access', 'Governor\'s Ball Ticket', 'Celebrity Seating'], image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=800&auto=format&fit=crop', disabled: true },
];

export const mockMessages: Message[] = [
  {
    id: 'msg-01',
    subject: 'Your Request',
    body: "Thank you for contacting us regarding your search for a vintage men's Rolex watch with a brown leather band. We are currently assembling options for you and will report back shortly. Thank you. Opula Concierge Team",
    from: 'Opula Concierge',
    timestamp: '2025-10-02T11:15:00',
    read: false,
  }
];

export const mockUser: User = {
  id: 'u_test_01',
  name: 'Test User',
  email: 'test@opula.test',
  address: '123 Luxury Lane, Beverly Hills, CA 90210',
  gender: 'Prefer not to say',
  age: 35,
  country: 'United States',
  avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop',
  membershipTier: 'Platinum',
  videosWatched: [{ video_id: 'v_jfk_live', title: 'JFK Lounge Live', watched_at: '2025-10-01T10:00:00Z' }],
  brandsVisited: ['Chanel', 'Rolex'],
  cartItems: [],
  purchases: [{ sku: 'rolex_submariner', price: 14450, purchased_at: '2025-10-01T10:20:00Z' }],
  favorites: [mockProducts[2]],
  preferences: {
    departureCities: ['JFK', 'LAX'],
    destinationCities: ['LHR', 'CDG'],
    preferredHotels: ['Four Seasons', 'Ritz-Carlton'],
    preferredAirlines: ['Emirates', 'Singapore Airlines'],
    dietaryPreferences: 'Vegetarian',
    dietaryRestrictions: 'None',
    medicalContact: 'Jane Doe, 555-123-4567',
    medicalInfo: 'Allergic to peanuts.',
    platform: 'Apple',
    primaryLanguage: 'English',
    secondaryLanguage: 'French',
    favoriteBrands: ['Rolex', 'Chanel', 'Hermès'],
    interests: 'Skiing, Sailing, Horse Riding, Opera, Fine Art, Tennis, French Wine, Italian Leather, 18K Gold Jewelry, Natural Diamonds, Adventure Travel, Wildlife Preservation, Eco-Travel, Yachting, Watch Collecting',
  },
  paymentMethod: {
    cardNumber: '**** **** **** 4242',
    expiryDate: '12/26',
    cvv: '123',
    zipCode: '90210',
  },
  hasAcceptedPrivacy: false,
  messages: mockMessages,
};

export const mockBrandMetrics: BrandMetric[] = [
  { brand: "Chanel", site_views: 1200, video_views: 800, plp_visits: 350, in_lounge_visits: 900, outside_app_visits: 300 },
  { brand: "Rolex", site_views: 1800, video_views: 1100, plp_visits: 650, in_lounge_visits: 1300, outside_app_visits: 500 },
  { brand: "Audemars Piguet", site_views: 950, video_views: 500, plp_visits: 200, in_lounge_visits: 700, outside_app_visits: 250 },
  { brand: "Armani", site_views: 850, video_views: 450, plp_visits: 180, in_lounge_visits: 600, outside_app_visits: 250 },
  { brand: "Bulgari", site_views: 1100, video_views: 700, plp_visits: 300, in_lounge_visits: 800, outside_app_visits: 300 },
  { brand: "Burberry", site_views: 1300, video_views: 850, plp_visits: 400, in_lounge_visits: 950, outside_app_visits: 350 },
  { brand: "Cartier", site_views: 1600, video_views: 1000, plp_visits: 550, in_lounge_visits: 1200, outside_app_visits: 400 },
  { brand: "Dior", site_views: 1400, video_views: 900, plp_visits: 420, in_lounge_visits: 1000, outside_app_visits: 400 },
  { brand: "Dom Pérignon", site_views: 700, video_views: 300, plp_visits: 150, in_lounge_visits: 500, outside_app_visits: 200 },
  { brand: "Gucci", site_views: 1700, video_views: 1050, plp_visits: 600, in_lounge_visits: 1250, outside_app_visits: 450 },
];

export const mockSystemMetrics: SystemMetric = {
  realtime_users: 412,
  hourly_users: [100, 120, 136, 412, 300, 250, 280, 310, 350, 400, 420, 410],
  daily_users: [2200, 2500, 2300, 2800, 3100, 3500, 3200],
  monthly_users: [60000, 75000, 82000, 79000, 91000, 95000],
};
