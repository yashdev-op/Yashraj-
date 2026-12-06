export type GalleryCategory = 'Adventures' | 'Music & Nights' | 'Family' | 'Milestones';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Adventures',
  'Music & Nights',
  'Family',
  'Milestones',
];

export const BLUEPRINT_LIMITS = {
  brotherNameMax: 60,
  senderNameMax: 60,
  birthdayIsoMax: 40,
  heroSubtitleMax: 240,
  cardHeadlineMax: 120,
  cardMessageMax: 2000,
  cardPostscriptMax: 240,
  photoUrlMax: 500,
  photoTitleMax: 100,
  photoCaptionMax: 400,
  photoYearMax: 20,
  photoLocationMax: 80,
  guestNameMax: 60,
  guestRelationshipMax: 40,
  guestMessageMax: 600,
  guestFavoriteMemoryMax: 200,
} as const;

export const IMAGE_URL_REGEX = /^(https:\/\/|\/src\/assets\/images\/|\/assets\/aistudio\/).+$/;
export const BIRTHDAY_ISO_REGEX = /^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}$/;

export interface CelebrationData {
  brotherName: string;
  senderName: string;
  turningAge: number;
  birthdayIso: string;
  heroSubtitle: string;
  cardHeadline: string;
  cardMessage: string;
  cardPostscript: string;
  coverPhotoUrl: string;
  isPublished: boolean;
  ownerId: string;
}

export interface PhotoMemoryItem {
  id: string;
  title: string;
  caption: string;
  imageUrl?: string;
  year: string;
  location: string;
  category: GalleryCategory;
  aspect?: 'wide' | 'standard';
  objectPosition?: 'top' | 'center';
  isTypographicCard?: boolean;
  quoteExcerpt?: string;
  isPublic: boolean;
  ownerId: string;
  isDefault?: boolean;
}

export interface GuestbookEntryItem {
  id: string;
  authorId: string;
  authorName: string;
  relationship: string;
  message: string;
  favoriteMemory: string;
  isPublic: boolean;
  createdAtMs: number;
  isDefault?: boolean;
}
