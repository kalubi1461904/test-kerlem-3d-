import type {
  ProductCatalogItem,
  ResponsiveAnchors,
  ResponsiveImageSet,
  SceneId,
} from '../types/kerLem';

/**
 * Registre centralisé des ressources — Kër Lem : La maison du quotidien.
 */
export const BRAND_IDENTITY = {
  name: 'Kër Lem',
  subtitle: 'La maison du quotidien',
  tagline: 'Le miel comme il devrait être.',
  origin: 'Tambacounda, Sénégal',
  promise:
    'Le miel pur de Tambacounda qui fait entrer la chaleur du vivant dans la maison du quotidien.',
  whatsappNumber: '221770000000',
  whatsappDisplay: 'WhatsApp direct',
  instagramHandle: '@kerlem.sn',
  email: 'contact@kerlem.sn',
  customGlbModelUrl: undefined as string | undefined,
};

const publicAsset = (path: string): string => `${import.meta.env.BASE_URL}${path.startsWith('/') ? path.slice(1) : path}`;

export const OFFICIAL_LOGO_URL = publicAsset('/assets/aistudio/Fichier_7-100_645ee1d1.jpg');
export const BRAND_IDENTITY_SHEET_URL = publicAsset('/assets/aistudio/Fichier_61000_3d341eba.jpg');
export const PRODUCT_TURNAROUND_URL =
  publicAsset('/assets/aistudio/Vues_du_pot_de_miel_K_r_Lem_bce33952.png');
export const STORYBOARD_REF_URL =
  publicAsset('/assets/aistudio/image.png_31e7c753_7c9f0857.jpg');

export const SCENE_IMAGES: Record<SceneId, ResponsiveImageSet> = {
  hero: {
    desktop: publicAsset('/assets/aistudio/Honey_flowing_from_wooden_spoon_449f6979_6529980e.jpg'),
    tablet: publicAsset('/assets/aistudio/Honey_flowing_from_wooden_spoon_449f6979_6529980e.jpg'),
    mobile: publicAsset('/assets/aistudio/Honey_flowing_from_wooden_spoon_449f6979_6529980e.jpg'),
    alt: 'Coulée dorée de miel pur Kër Lem tombant d’une cuillère en bois',
    objectPosition: {
      desktop: '50% 42%',
      tablet: '50% 42%',
      mobile: '50% 38%',
    },
  },
  woman: {
    desktop: publicAsset('/assets/aistudio/Adapting_image_for_desktop_format_e3140d79_7c12f6b3.jpg'),
    tablet: publicAsset('/assets/aistudio/Adapting_image_for_desktop_format_e3140d79_7c12f6b3.jpg'),
    mobile: publicAsset('/assets/aistudio/Adapting_image_for_desktop_format_e3140d79_7c12f6b3.jpg'),
    alt: 'Jeune femme versant un filet de miel pur sur une salade fraîche à table',
    objectPosition: {
      desktop: '50% 50%',
      tablet: '48% 50%',
      mobile: '45% 58%',
    },
  },
  athlete: {
    desktop: publicAsset('/assets/aistudio/Athletic_young_man_holding_bowl_f63b289e_1c4fe6ac.jpg'),
    tablet: publicAsset('/assets/aistudio/Athletic_young_man_holding_bowl_f63b289e_1c4fe6ac.jpg'),
    mobile: publicAsset('/assets/aistudio/Athletic_young_man_holding_bowl_f63b289e_1c4fe6ac.jpg'),
    alt: 'Jeune sportif africain souriant après l’entraînement devant son bol au miel Kër Lem',
    objectPosition: {
      desktop: '50% 50%',
      tablet: '58% 45%',
      mobile: '66% 52%',
    },
  },
  family: {
    desktop: publicAsset('/assets/aistudio/Adapt_image_for_desktop_format_443778f4_6b646a6a.jpg'),
    tablet: publicAsset('/assets/aistudio/Adapt_image_for_desktop_format_443778f4_6b646a6a.jpg'),
    mobile: publicAsset('/assets/aistudio/Adapt_image_for_desktop_format_443778f4_6b646a6a.jpg'),
    alt: 'Mère et fille cuisinant ensemble dans une cuisine lumineuse avec le pot Kër Lem',
    objectPosition: {
      desktop: '50% 50%',
      tablet: '56% 50%',
      mobile: '58% 55%',
    },
  },
  explosion: {
    desktop: publicAsset('/assets/aistudio/Adapte_et_optimise_l_image_fe54ce30_9c286013.jpg'),
    tablet: publicAsset('/assets/aistudio/Adapte_et_optimise_l_image_fe54ce30_9c286013.jpg'),
    mobile: publicAsset('/assets/aistudio/Adapte_et_optimise_l_image_fe54ce30_9c286013.jpg'),
    alt: 'Vague dorée de miel pur en mouvement autour du pot Kër Lem intact',
    objectPosition: {
      desktop: '50% 50%',
      tablet: '62% 50%',
      mobile: '68% 50%',
    },
  },
  natural: {
    desktop: publicAsset('/assets/aistudio/Adapt_image_for_desktop_format_d0a2be55_daf62ceb.jpg'),
    tablet: publicAsset('/assets/aistudio/Adapt_image_for_desktop_format_d0a2be55_daf62ceb.jpg'),
    mobile: publicAsset('/assets/aistudio/Adapt_image_for_desktop_format_d0a2be55_daf62ceb.jpg'),
    alt: 'Pot ouvert Kër Lem avec couvercle en bois et coulée de miel doré sur une cuillère',
    objectPosition: {
      desktop: '50% 50%',
      tablet: '50% 50%',
      mobile: '50% 52%',
    },
  },
  welcome: {
    desktop: publicAsset('/assets/aistudio/Optimize_image_for_desktop_format_6ecbd21c_18c29449.jpg'),
    tablet: publicAsset('/assets/aistudio/Optimize_image_for_desktop_format_6ecbd21c_18c29449.jpg'),
    mobile: publicAsset('/assets/aistudio/Optimize_image_for_desktop_format_6ecbd21c_18c29449.jpg'),
    alt: 'Pot Kër Lem 500 g sur une table en bois avec yaourt au miel, pain artisanal et cuillère',
    objectPosition: {
      desktop: '50% 50%',
      tablet: '44% 50%',
      mobile: '42% 52%',
    },
  },
};

export const SECONDARY_MEDIA = {
  macroFlowing: publicAsset('/assets/aistudio/Honey_flowing_from_wooden_spoon_449f6979_6529980e.jpg'),
  tastingRitual: publicAsset('/assets/aistudio/Honey_pot_tasting_ritual_5c7e1ee7_adc29046.jpg'),
  floatingEditorial:
    publicAsset('/assets/aistudio/Cr_er_photographie_publicitaire___c4dc09e5_2K_22a96a8c.jpg'),
  familyCake: publicAsset('/assets/aistudio/Woman_and_children_baking_cake_f09b592b_c45e052f.jpg'),
};

/**
 * Mesures exactes (relevées sur grille ±0,5 %) du pot photographié dans chaque image 16:9.
 * Utilise la même image sur desktop/tablette/mobile afin que l'ancrage reste rigoureusement identique.
 */
export const PHOTO_JAR_ANCHORS: Record<Exclude<SceneId, 'hero'>, ResponsiveAnchors> = {
  // Open jar: x 41.7%..48.5%, y 75.7%..94.7%
  woman: {
    desktop: { xPct: 0.451, yPct: 0.852, widthPct: 0.068, heightPct: 0.19, isOpen: true, rotY: 0, rotZ: 0 },
    tablet: { xPct: 0.451, yPct: 0.852, widthPct: 0.068, heightPct: 0.19, isOpen: true, rotY: 0, rotZ: 0 },
    mobile: { xPct: 0.451, yPct: 0.852, widthPct: 0.068, heightPct: 0.19, isOpen: true, rotY: 0, rotZ: 0 },
  },
  // Open jar: x 72.5%..89.0%, y 55.2%..99.0%
  athlete: {
    desktop: { xPct: 0.807, yPct: 0.771, widthPct: 0.165, heightPct: 0.438, isOpen: true, rotY: 0, rotZ: 0 },
    tablet: { xPct: 0.807, yPct: 0.771, widthPct: 0.165, heightPct: 0.438, isOpen: true, rotY: 0, rotZ: 0 },
    mobile: { xPct: 0.807, yPct: 0.771, widthPct: 0.165, heightPct: 0.438, isOpen: true, rotY: 0, rotZ: 0 },
  },
  // Closed jar: x 55.5%..62.2%, y 73.2%..94.3%
  family: {
    desktop: { xPct: 0.588, yPct: 0.837, widthPct: 0.067, heightPct: 0.211, isOpen: false, rotY: 0, rotZ: 0 },
    tablet: { xPct: 0.588, yPct: 0.837, widthPct: 0.067, heightPct: 0.211, isOpen: false, rotY: 0, rotZ: 0 },
    mobile: { xPct: 0.588, yPct: 0.837, widthPct: 0.067, heightPct: 0.211, isOpen: false, rotY: 0, rotZ: 0 },
  },
  // Closed jar: x 59.0%..79.1%, y 23.0%..84.3%
  explosion: {
    desktop: { xPct: 0.691, yPct: 0.537, widthPct: 0.201, heightPct: 0.613, isOpen: false, rotY: 0, rotZ: 0 },
    tablet: { xPct: 0.691, yPct: 0.537, widthPct: 0.201, heightPct: 0.613, isOpen: false, rotY: 0, rotZ: 0 },
    mobile: { xPct: 0.691, yPct: 0.537, widthPct: 0.201, heightPct: 0.613, isOpen: false, rotY: 0, rotZ: 0 },
  },
  // Open jar: x 41.4%..59.7%, y 40.9%..89.8%
  natural: {
    desktop: { xPct: 0.506, yPct: 0.654, widthPct: 0.183, heightPct: 0.489, isOpen: true, rotY: 0, rotZ: 0 },
    tablet: { xPct: 0.506, yPct: 0.654, widthPct: 0.183, heightPct: 0.489, isOpen: true, rotY: 0, rotZ: 0 },
    mobile: { xPct: 0.506, yPct: 0.654, widthPct: 0.183, heightPct: 0.489, isOpen: true, rotY: 0, rotZ: 0 },
  },
  // Closed jar: x 34.3%..47.9%, y 36.8%..79.2%
  welcome: {
    desktop: { xPct: 0.411, yPct: 0.58, widthPct: 0.136, heightPct: 0.424, isOpen: false, rotY: 0, rotZ: 0 },
    tablet: { xPct: 0.411, yPct: 0.58, widthPct: 0.136, heightPct: 0.424, isOpen: false, rotY: 0, rotZ: 0 },
    mobile: { xPct: 0.411, yPct: 0.58, widthPct: 0.136, heightPct: 0.424, isOpen: false, rotY: 0, rotZ: 0 },
  },
};

export const SCENE_META: Array<{ id: SceneId; index: string; label: string; dark?: boolean }> = [
  { id: 'hero', index: '01', label: 'Accueil' },
  { id: 'woman', index: '02', label: 'Le rituel' },
  { id: 'athlete', index: '03', label: 'L’énergie' },
  { id: 'family', index: '04', label: 'Le partage' },
  { id: 'explosion', index: '05', label: 'L’éclat', dark: true },
  { id: 'natural', index: '06', label: 'La richesse' },
  { id: 'welcome', index: '07', label: 'Bienvenue' },
];

export const PRODUCTS: ProductCatalogItem[] = [
  {
    id: 'miel-pur-500g',
    name: 'Miel Pur — Pot en verre',
    format: '500 g',
    description:
      'Le pot emblématique Kër Lem, avec son couvercle en bois tourné et son bandeau de fermeture.',
    image: SCENE_IMAGES.welcome.desktop,
    details: ['100 % naturel', 'Non chauffé', 'Origine Tambacounda'],
  },
  {
    id: 'rituel-degustation',
    name: 'Format dégustation et table',
    format: 'Format quotidien',
    description:
      'Idéal pour accompagner les petits-déjeuners, salades et pauses sucrées du quotidien.',
    image: SECONDARY_MEDIA.tastingRitual,
    details: ['Sans additifs', 'Sans sucre ajouté', 'Récolte locale'],
  },
  {
    id: 'attention-partage',
    name: 'Offrir la douceur Kër Lem',
    format: 'Sur commande',
    description:
      'Un pot authentique de Tambacounda à partager lors des repas de famille et occasions spéciales.',
    image: SCENE_IMAGES.natural.desktop,
    details: ['Pot en verre ambré', 'Couvercle en bois', 'Préparation soignée'],
  },
];

export const BRAND_COMMITMENTS = [
  {
    title: 'Origine Tambacounda',
    text: 'Récolté avec soin par les apiculteurs locaux au cœur de la nature sénégalaise.',
  },
  {
    title: 'Pureté respectée',
    text: 'Miel 100 % naturel, non chauffé, sans additifs et sans sucre ajouté.',
  },
  {
    title: 'Conseils de conservation',
    text: 'À conserver dans un endroit frais et sec, à l’abri de la lumière et de la chaleur.',
  },
];

export const PRIORITY_PRELOAD_URLS: string[] = [
  OFFICIAL_LOGO_URL,
  SCENE_IMAGES.hero.desktop,
  SCENE_IMAGES.woman.desktop,
  SCENE_IMAGES.athlete.desktop,
  SCENE_IMAGES.family.desktop,
  SCENE_IMAGES.explosion.desktop,
  SCENE_IMAGES.natural.desktop,
  SCENE_IMAGES.welcome.desktop,
];

export function formatOptionalPrice(priceFcfa?: number): string {
  if (typeof priceFcfa === 'number') {
    return `${new Intl.NumberFormat('fr-FR').format(priceFcfa)} FCFA`;
  }
  return 'Tarif sur demande';
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BRAND_IDENTITY.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
