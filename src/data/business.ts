export const BUSINESS = {
  name: 'New Life Supreme Wash – Auto Detailing',
  shortName: 'New Life Supreme Wash',
  address: '17211 Folsom Dr, Houston, TX 77049, United States',
  streetAddress: '17211 Folsom Dr',
  cityStateZip: 'Houston, TX 77049',
  country: 'United States',
  phoneDisplay: '+1 832-245-8936',
  phoneHref: 'tel:+18322458936',
  rating: '5.0',
  reviewCount: '350',
  mapsUrl: 'https://maps.app.goo.gl/fcjRiF1Gozec2xKS6',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=17211+Folsom+Dr,+Houston,+TX+77049,+United+States&output=embed',
} as const;

export const MEDIA = {
  heroStudio: '/src/assets/images/hero_detailing_studio_1798531598701.jpg',
  interiorLeather: '/src/assets/images/interior_leather_detail_1798531597228.jpg',
  exteriorRed: '/src/assets/images/exterior_paint_gloss_1798531599371.jpg',
  exteriorBeforeNatural: '/src/assets/images/exterior_paint_before_natural_1798532597239.jpg',
  engineBay: '/src/assets/images/engine_bay_clean_1798531600142.jpg',
  truckWhite: '/src/assets/images/truck_pearl_white_1798531599455.jpg',
  suvBlue: '/src/assets/images/suv_deep_blue_1798531600308.jpg',
} as const;

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'vehicles', label: 'Vehicles', href: '#vehicles' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'reviews', label: 'Reviews', href: '#reviews' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export interface ServiceItem {
  id: string;
  number: string;
  name: string;
  description: string;
  focus: string;
  image?: string;
  imageAlt: string;
  objectPosition?: string;
  isDrivewayVisual?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'interior-detailing',
    number: '01',
    name: 'Interior Detailing',
    description: 'Professional interior-focused vehicle cleaning.',
    focus: 'Cabin surfaces, seats, console, and trim care',
    image: MEDIA.interiorLeather,
    imageAlt: 'Clean black leather vehicle interior with detailed steering wheel and console',
    objectPosition: 'center center',
  },
  {
    id: 'exterior-detailing',
    number: '02',
    name: 'Exterior Detailing',
    description: 'Exterior vehicle cleaning and detailing care.',
    focus: 'Paintwork wash, gloss finish, and wheel attention',
    image: MEDIA.exteriorRed,
    imageAlt: 'Freshly detailed deep metallic red sedan showing water beading and reflections',
    objectPosition: 'center center',
  },
  {
    id: 'complete-vehicle-detailing',
    number: '03',
    name: 'Complete Vehicle Detailing',
    description: 'Interior and exterior detailing services.',
    focus: 'Full inside-and-out vehicle care in one visit',
    image: MEDIA.suvBlue,
    imageAlt: 'Deep metallic blue full-size SUV after complete interior and exterior detailing',
    objectPosition: 'center center',
  },
  {
    id: 'truck-detailing',
    number: '04',
    name: 'Truck Detailing',
    description: 'Detailing care for pickup trucks and larger vehicles.',
    focus: 'Full-size cab, exterior panels, wheels, and trim',
    image: MEDIA.truckWhite,
    imageAlt: 'Pearl white American crew-cab pickup truck detailed in dark studio',
    objectPosition: 'center center',
  },
  {
    id: 'engine-bay-cleaning',
    number: '05',
    name: 'Engine Bay Cleaning',
    description: 'Engine bay cleaning and detailing.',
    focus: 'Under-hood grime removal and clean finish presentation',
    image: MEDIA.engineBay,
    imageAlt: 'Spotless modern automotive engine bay with satin matte covers and aluminum pipes',
    objectPosition: 'center center',
  },
  {
    id: 'driveway-cleaning',
    number: '06',
    name: 'Driveway Cleaning',
    description: 'Driveway cleaning services.',
    focus: 'Targeted surface cleaning for residential concrete driveways',
    imageAlt: 'Architectural illustration showing weathered concrete contrasted with freshly cleaned driveway',
    isDrivewayVisual: true,
  },
];

export type VehicleCategory = 'Pickup Trucks' | 'SUVs' | 'Sedans';

export interface ShowcaseVehicle {
  id: string;
  name: string;
  category: VehicleCategory;
  colorName: string;
  colorHex: string;
  image: string;
  imageFilter: string;
  imagePosition: string;
  note: string;
}

export const SHOWCASE_VEHICLES: ShowcaseVehicle[] = [
  // Pickup Trucks
  {
    id: 'ford-f150',
    name: 'Ford F-150',
    category: 'Pickup Trucks',
    colorName: 'Glossy Black',
    colorHex: '#15171A',
    image: MEDIA.heroStudio,
    imageFilter: 'contrast(1.06) brightness(1.04)',
    imagePosition: '54% 52%',
    note: 'Full-size crew-cab pickup · Illustrative studio view',
  },
  {
    id: 'chevrolet-silverado',
    name: 'Chevrolet Silverado',
    category: 'Pickup Trucks',
    colorName: 'Pearl White',
    colorHex: '#E9EAEC',
    image: MEDIA.truckWhite,
    imageFilter: 'contrast(1.04) brightness(1.02)',
    imagePosition: '50% 54%',
    note: 'Full-size pickup truck · Illustrative studio view',
  },
  {
    id: 'gmc-sierra',
    name: 'GMC Sierra',
    category: 'Pickup Trucks',
    colorName: 'Metallic Silver',
    colorHex: '#9BA2A8',
    image: MEDIA.truckWhite,
    imageFilter: 'saturate(0.12) brightness(0.84) contrast(1.16)',
    imagePosition: '58% 52%',
    note: 'Full-size pickup truck · Illustrative studio view',
  },
  {
    id: 'ram-1500',
    name: 'RAM 1500',
    category: 'Pickup Trucks',
    colorName: 'Racing Red',
    colorHex: '#A61C1C',
    image: MEDIA.heroStudio,
    imageFilter: 'sepia(0.45) hue-rotate(-32deg) saturate(2.1) brightness(0.95) contrast(1.1)',
    imagePosition: '46% 52%',
    note: 'Full-size crew-cab pickup · Illustrative studio view',
  },

  // SUVs
  {
    id: 'chevrolet-tahoe',
    name: 'Chevrolet Tahoe',
    category: 'SUVs',
    colorName: 'Deep Blue',
    colorHex: '#16386B',
    image: MEDIA.suvBlue,
    imageFilter: 'contrast(1.05) saturate(1.1)',
    imagePosition: '50% 52%',
    note: 'Full-size family SUV · Illustrative studio view',
  },
  {
    id: 'ford-explorer',
    name: 'Ford Explorer',
    category: 'SUVs',
    colorName: 'Dark Grey',
    colorHex: '#3B4046',
    image: MEDIA.suvBlue,
    imageFilter: 'grayscale(0.88) contrast(1.15) brightness(0.92)',
    imagePosition: '44% 50%',
    note: 'Three-row SUV · Illustrative studio view',
  },
  {
    id: 'jeep-grand-cherokee',
    name: 'Jeep Grand Cherokee',
    category: 'SUVs',
    colorName: 'Glossy Black',
    colorHex: '#15171A',
    image: MEDIA.suvBlue,
    imageFilter: 'grayscale(0.95) brightness(0.76) contrast(1.28)',
    imagePosition: '56% 50%',
    note: 'Midsize SUV · Illustrative studio view',
  },
  {
    id: 'toyota-rav4',
    name: 'Toyota RAV4',
    category: 'SUVs',
    colorName: 'Metallic Silver',
    colorHex: '#9BA2A8',
    image: MEDIA.suvBlue,
    imageFilter: 'grayscale(0.9) brightness(1.18) contrast(1.06)',
    imagePosition: '52% 48%',
    note: 'Compact crossover SUV · Illustrative studio view',
  },

  // Sedans
  {
    id: 'toyota-camry',
    name: 'Toyota Camry',
    category: 'Sedans',
    colorName: 'Pearl White',
    colorHex: '#E9EAEC',
    image: MEDIA.exteriorRed,
    imageFilter: 'grayscale(0.92) brightness(1.32) contrast(1.05)',
    imagePosition: '50% 55%',
    note: 'Midsize daily sedan · Illustrative studio view',
  },
  {
    id: 'honda-accord',
    name: 'Honda Accord',
    category: 'Sedans',
    colorName: 'Deep Blue',
    colorHex: '#16386B',
    image: MEDIA.exteriorRed,
    imageFilter: 'hue-rotate(210deg) saturate(1.15) brightness(0.98) contrast(1.08)',
    imagePosition: '46% 54%',
    note: 'Midsize sedan · Illustrative studio view',
  },
  {
    id: 'tesla-model-3',
    name: 'Tesla Model 3',
    category: 'Sedans',
    colorName: 'Racing Red',
    colorHex: '#A61C1C',
    image: MEDIA.exteriorRed,
    imageFilter: 'contrast(1.08) saturate(1.18) brightness(1.02)',
    imagePosition: '54% 52%',
    note: 'Electric sedan · Illustrative studio view',
  },
  {
    id: 'nissan-altima',
    name: 'Nissan Altima',
    category: 'Sedans',
    colorName: 'Dark Grey',
    colorHex: '#3B4046',
    image: MEDIA.exteriorRed,
    imageFilter: 'grayscale(0.86) brightness(0.9) contrast(1.18)',
    imagePosition: '50% 52%',
    note: 'Midsize sedan · Illustrative studio view',
  },
];

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  icon: 'eye' | 'shield' | 'layers' | 'car' | 'award';
}

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'attention',
    title: 'Attention to Detail',
    description:
      'Every panel, seam, vent, and trim surface receives careful, unhurried cleaning.',
    icon: 'eye',
  },
  {
    id: 'professional',
    title: 'Professional Service',
    description:
      'Clear communication, punctual appointments, and respectful care for your vehicle.',
    icon: 'shield',
  },
  {
    id: 'interior-exterior',
    title: 'Interior & Exterior Care',
    description:
      'From spotless leather cabins to mirror-clean exterior finishes, both inside and out are covered.',
    icon: 'layers',
  },
  {
    id: 'vehicle-focused',
    title: 'Vehicle-Focused Cleaning',
    description:
      'Cleaning methods suited to everyday sedans, SUVs, and full-size pickup trucks.',
    icon: 'car',
  },
  {
    id: 'quality',
    title: 'Quality-Focused Approach',
    description:
      'Consistent standards aimed at a clean, refined finish you notice the moment you step back.',
    icon: 'award',
  },
];

export type GalleryCategory = 'All' | 'Interior' | 'Exterior' | 'Trucks' | 'SUVs' | 'Engine Bay';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  image: string;
  alt: string;
  objectPosition?: string;
  aspectClass?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Glossy Black Crew-Cab Truck',
    category: 'Trucks',
    caption: 'Illustrative studio showcase · Exterior gloss finish under linear bay lighting',
    image: MEDIA.heroStudio,
    alt: 'Glossy black crew-cab pickup truck in dark detailing studio',
    objectPosition: 'center center',
    aspectClass: 'md:col-span-2 aspect-[16/9]',
  },
  {
    id: 'gal-2',
    title: 'Black Leather Cabin Detail',
    category: 'Interior',
    caption: 'Illustrative studio showcase · Clean steering wheel, console, and satin trim',
    image: MEDIA.interiorLeather,
    alt: 'Freshly detailed black leather automotive interior',
    objectPosition: 'center center',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-3',
    title: 'Engine Bay Satin Finish',
    category: 'Engine Bay',
    caption: 'Illustrative studio showcase · Clean hoses, intake hardware, and matte covers',
    image: MEDIA.engineBay,
    alt: 'Cleaned automotive engine bay with satin matte surfaces',
    objectPosition: 'center center',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-4',
    title: 'Deep Blue Full-Size SUV',
    category: 'SUVs',
    caption: 'Illustrative studio showcase · Complete exterior reflection depth',
    image: MEDIA.suvBlue,
    alt: 'Deep sapphire metallic blue full-size SUV in concrete showroom',
    objectPosition: 'center center',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-5',
    title: 'Pearl White Pickup Profile',
    category: 'Trucks',
    caption: 'Illustrative studio showcase · Full-size truck exterior and dressed tires',
    image: MEDIA.truckWhite,
    alt: 'Pearl white American pickup truck parked under soft studio lighting',
    objectPosition: 'center center',
    aspectClass: 'md:col-span-2 aspect-[16/9]',
  },
  {
    id: 'gal-6',
    title: 'Racing Red Water Beading',
    category: 'Exterior',
    caption: 'Illustrative studio showcase · Crisp paintwork finish and surface clarity',
    image: MEDIA.exteriorRed,
    alt: 'Deep metallic red sedan paintwork with water beading in dark studio',
    objectPosition: 'center center',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-7',
    title: 'Center Console & Trim Precision',
    category: 'Interior',
    caption: 'Illustrative studio showcase · Detail view of interior controls and upholstery',
    image: MEDIA.interiorLeather,
    alt: 'Close view of detailed SUV dashboard, steering wheel, and leather seats',
    objectPosition: '68% 72%',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-8',
    title: 'Front Fender & Lighting Polish',
    category: 'Exterior',
    caption: 'Illustrative studio showcase · Clean sculpted bodywork and reflections',
    image: MEDIA.exteriorRed,
    alt: 'Close-up of glossy red sedan front fender and headlight reflections',
    objectPosition: '28% 58%',
    aspectClass: 'aspect-[4/3]',
  },
];

export interface ReviewItem {
  id: string;
  quote: string;
  label: string;
}

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    quote:
      'Uli was extremely professional, attentive, and thorough throughout the entire process. Our car looks absolutely amazing.',
    label: 'Google Review Excerpt',
  },
  {
    id: 'rev-2',
    quote:
      'Great service! The team was punctual and did a phenomenal job detailing interior and exterior of my car.',
    label: 'Google Review Excerpt',
  },
  {
    id: 'rev-3',
    quote: 'Quick to respond, excellent quality service and is very detailed.',
    label: 'Google Review Excerpt',
  },
];
